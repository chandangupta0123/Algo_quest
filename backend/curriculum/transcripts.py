# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0

import json
import logging
import re

import requests
import yt_dlp

logger = logging.getLogger(__name__)

_PREFERRED_LANGS = ('en', 'en-US', 'en-GB', 'en-orig')
_PREFERRED_FORMATS = ('json3', 'vtt', 'srv3')

MAX_TRANSCRIPT_CHARS = 20000


class TranscriptFetchError(Exception):
    """Raised when a caption fetch fails for a transient reason (network
    error, rate limit) — as opposed to the video simply having no captions.
    Callers should NOT cache this as "no transcript"; the same lesson should
    be retried on a future request instead of being stuck permanently."""


def is_youtube_url(url: str) -> bool:
    return bool(url) and ('youtube.com' in url or 'youtu.be' in url)


def fetch_youtube_transcript(video_url: str) -> str | None:

    ydl_opts = {'quiet': True, 'no_warnings': True, 'skip_download': True}
    try:
        with yt_dlp.YoutubeDL(ydl_opts) as ydl:
            info = ydl.extract_info(video_url, download=False)
    except Exception as exc:
        raise TranscriptFetchError(f"could not fetch caption metadata: {exc}") from exc

    if not info:
        return None

    track = (
        _pick_caption_track(info.get('subtitles') or {})
        or _pick_caption_track(info.get('automatic_captions') or {})
    )
    if not track:
        logger.info("No captions available for %s.", video_url)
        return None

    try:

        response = requests.get(
            track['url'],
            timeout=15,
            headers={
                "User-Agent": (
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
                    "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
                ),
            },
        )
        response.raise_for_status()
    except requests.RequestException as exc:
        raise TranscriptFetchError(f"could not download caption track: {exc}") from exc

    text = _captions_to_text(response.text, track.get('ext', ''))
    return text or None


def _pick_caption_track(caption_map: dict) -> dict | None:
    for lang in _PREFERRED_LANGS:
        formats = caption_map.get(lang)
        if not formats:
            continue
        by_ext = {fmt.get('ext'): fmt for fmt in formats}
        for ext in _PREFERRED_FORMATS:
            if ext in by_ext:
                return by_ext[ext]
    return None


def _captions_to_text(raw: str, ext: str) -> str:
    if ext == 'json3':
        return _json3_to_text(raw)
    return _vtt_to_text(raw)


def _json3_to_text(raw: str) -> str:
    try:
        data = json.loads(raw)
    except json.JSONDecodeError:
        return ''
    words = []
    for event in data.get('events', []):
        for seg in event.get('segs') or []:
            text = seg.get('utf8', '')
            if text:
                words.append(text)
    return ''.join(words).replace('\n', ' ').strip()


_TAG_RE = re.compile(r'<[^>]+>')


def _vtt_to_text(vtt: str) -> str:
    lines = []
    for raw_line in vtt.splitlines():
        line = raw_line.strip()
        if not line or line == 'WEBVTT' or '-->' in line or line.isdigit():
            continue
        lines.append(_TAG_RE.sub('', line))
    deduped = []
    for line in lines:
        if not deduped or deduped[-1] != line:
            deduped.append(line)
    return ' '.join(deduped)


def truncate_transcript(text: str, max_chars: int = MAX_TRANSCRIPT_CHARS) -> str:
    if len(text) <= max_chars:
        return text
    return text[:max_chars] + " …[transcript truncated]"

# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers


class DeviceTransferRequestSerializer(serializers.Serializer):
    """Submission for a Device Transfer Request. Authenticated via a signed
    `transfer_ticket` (see devices.views.check_device_for_login) rather than a
    Bearer token, since the user has no valid access token at this point —
    their login was blocked precisely because of the device mismatch."""
    transfer_ticket = serializers.CharField()
    reason = serializers.CharField(max_length=1000)
    device_uuid = serializers.UUIDField()
    fingerprint_hash = serializers.CharField(max_length=64, required=False, allow_blank=True)

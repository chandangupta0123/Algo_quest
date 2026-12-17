# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers
from .models import Cohort, PricingPlan


class CohortSerializer(serializers.ModelSerializer):
    """Cohort serializer with camelCase output."""

    class Meta:
        model = Cohort
        fields = '__all__'

    def _serialize_mentor(self, mentor):
        """Serialize an Instructor instance to frontend format."""
        return {
            'name': mentor.name,
            'role': mentor.role,
            'bio': mentor.bio,
            'image': mentor.image_url,
            'achievementBadges': mentor.achievement_badges,
            'experienceLogos': mentor.experience_logos,
            'linkedinUrl': mentor.linkedin_url or None,
        }

    def _serialize_testimonial(self, t):
        """Serialize a Testimonial instance to frontend format."""
        data = {
            'id': t.id,
            'name': t.name,
            'role': t.role,
            'company': t.company,
            'image': t.image_url,
            'content': t.content,
            'rating': t.rating,
            'featured': t.is_featured,
            'type': t.testimonial_type,
        }
        if t.previous_role:
            data['previousRole'] = t.previous_role
        if t.salary_before:
            data['salaryBefore'] = t.salary_before
        if t.salary_after:
            data['salaryAfter'] = t.salary_after
        if t.video_url:
            data['videoUrl'] = t.video_url
        if t.linkedin_url:
            data['linkedinUrl'] = t.linkedin_url
        return data

    def _serialize_faq(self, faq):
        """Serialize a FAQ instance to frontend format."""
        return {
            'question': faq.question,
            'answer': faq.answer,
        }

    def _serialize_pain_point(self, pp):
        """Serialize a PainPoint instance to frontend format."""
        return {
            'iconName': pp.icon_name,
            'title': pp.title,
            'description': pp.description,
        }

    def _serialize_transformation(self, t):
        """Serialize a Transformation instance to frontend format."""
        return {
            'before': t.before,
            'after': t.after,
        }

    def _serialize_achievement(self, a):
        """Serialize an Achievement instance to frontend format."""
        data = {
            'badgeText': a.badge_text,
            'title': a.title,
            'subtitle': a.subtitle,
            'description': a.description,
            'highlights': a.highlights,
        }
        if a.video_url:
            data['videoUrl'] = a.video_url
        if a.video_thumbnail:
            data['videoThumbnail'] = a.video_thumbnail
        return data

    def _serialize_why_different_card(self, card):
        """Serialize a WhyDifferentCard instance to frontend format."""
        return {
            'iconName': card.icon_name,
            'title': card.title,
            'description': card.description,
        }

    def _serialize_mentor_insight(self, insight):
        """Serialize a MentorInsight instance to frontend format."""
        return {
            'id': insight.id,
            'title': insight.title,
            'category': insight.category,
            'description': insight.description,
            'videoUrl': insight.video_url,
            'thumbnail': insight.thumbnail_url,
        }

    def to_representation(self, instance):
        data = {
            'id': str(instance.id),
            'name': instance.name,
            'slug': instance.slug,
            'description': instance.description,
            'longDescription': instance.long_description,
            'icon': instance.icon,
            'color': instance.color,
            'image': instance.image,
            'heroVideoUrl': instance.hero_video_url or None,
            'duration': instance.duration,
            'level': instance.level,
            'enrolledCount': instance.enrollments.filter(status='active').count(),
            'startDate': instance.start_date,
            'price': float(instance.price),
            'originalPrice': float(instance.original_price),
            'features': instance.features,
            'curriculum': instance.curriculum,
        }

        # Include optional per-cohort content only if they have data
        mentors = instance.mentors.filter(is_active=True)
        if mentors.exists():
            data['mentors'] = [self._serialize_mentor(m) for m in mentors]

        testimonials = instance.testimonials.filter(is_active=True)
        if testimonials.exists():
            data['testimonials'] = [self._serialize_testimonial(t) for t in testimonials]

        faqs = instance.faqs.filter(is_active=True)
        if faqs.exists():
            data['faqs'] = [self._serialize_faq(f) for f in faqs]

        pain_points = instance.pain_points.filter(is_active=True)
        if pain_points.exists():
            data['painPoints'] = [self._serialize_pain_point(pp) for pp in pain_points]

        transformations = instance.transformations.filter(is_active=True)
        if transformations.exists():
            data['transformations'] = [self._serialize_transformation(t) for t in transformations]

        achievements = instance.achievements.filter(is_active=True)
        if achievements.exists():
            data['achievements'] = [self._serialize_achievement(a) for a in achievements]

        why_different_cards = instance.why_different_cards.filter(is_active=True)
        if why_different_cards.exists():
            data['whyDifferentCards'] = [self._serialize_why_different_card(c) for c in why_different_cards]
            # Include video config if cards exist and video URL is set
            if instance.why_different_video_url:
                data['whyDifferent'] = {
                    'videoUrl': instance.why_different_video_url,
                    'videoThumbnail': instance.why_different_video_thumbnail or None,
                    'presenterName': instance.why_different_presenter_name or None,
                    'presenterTitle': instance.why_different_presenter_title or None,
                }

        # Program Overview video (for "Everything You Need" section)
        if instance.program_overview_video_url:
            data['programOverview'] = {
                'videoUrl': instance.program_overview_video_url,
                'title': instance.program_overview_video_title or None,
                'subtitle': instance.program_overview_video_subtitle or None,
            }

        # Mentor Insights section
        mentor_insights = instance.mentor_insights.filter(is_active=True)
        if mentor_insights.exists():
            data['mentorInsights'] = [self._serialize_mentor_insight(i) for i in mentor_insights]
            # Include headline config if insights exist
            if instance.mentor_insights_headline:
                data['mentorInsightsConfig'] = {
                    'headline': instance.mentor_insights_headline,
                    'subtitle': instance.mentor_insights_subtitle or None,
                }

        
        try:
            kb = instance.knowledge_base
            data['hasKnowledgeBase'] = kb.is_active
            data['knowledgeBaseTitle'] = kb.title
            data['knowledgeBaseDescription'] = kb.description
        except Exception:
            data['hasKnowledgeBase'] = False

        return data


class PricingPlanSerializer(serializers.ModelSerializer):
    """Pricing plan serializer with camelCase output."""

    class Meta:
        model = PricingPlan
        fields = '__all__'

    def to_representation(self, instance):
        data = {
            'id': instance.plan_id,
            'name': instance.name,
            'badge': instance.badge,
            'gstRate': float(instance.gst_rate),
            'total': float(instance.total),
            'description': instance.description,
            'highlight': instance.highlight,
        }
        # Include optional fields only if they have values
        if instance.original_price is not None:
            data['originalPrice'] = float(instance.original_price)
        if instance.price is not None:
            data['price'] = float(instance.price)
        if instance.price_per_month is not None:
            data['pricePerMonth'] = float(instance.price_per_month)
        return data

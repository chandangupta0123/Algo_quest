# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import (
    LandingPageConfig,
    CompanyLogo,
    Instructor,
    Testimonial,
    SalaryReveal,
    Bonus,
    FAQ,
    WhyDifferentCard,
    Transformation,
)
from .serializers import (
    CompanyLogoSerializer,
    InstructorSerializer,
    TestimonialSerializer,
    SalaryRevealSerializer,
    BonusSerializer,
    FAQSerializer,
    TransformationSerializer,
)


@api_view(['GET'])
@permission_classes([AllowAny])
def landing_page_content(request):
    """
    Single endpoint returning all landing page content.
    This allows the frontend to fetch all dynamic content in one request.
    """
    # Get active landing page config
    config = LandingPageConfig.get_active()

    # Get all active content items
    companies = CompanyLogo.objects.filter(is_active=True)
    instructors = Instructor.objects.filter(is_active=True)
    testimonials = Testimonial.objects.filter(is_active=True)
    salary_reveals = SalaryReveal.objects.filter(is_active=True)
    bonuses = Bonus.objects.filter(is_active=True)
    faqs = FAQ.objects.filter(is_active=True)

    # Use config-selected items if available, otherwise fall back to all active
    if config and config.transformations.exists():
        transformations = config.transformations.filter(is_active=True)
    else:
        transformations = Transformation.objects.filter(is_active=True)

    if config and config.why_different_cards.exists():
        why_different_cards = config.why_different_cards.filter(is_active=True)
    else:
        why_different_cards = WhyDifferentCard.objects.filter(is_active=True)

    # Build response
    response_data = {
        'hero': None,
        'countdown': None,
        'stats': None,
        'contact': None,
        'whyDifferent': None,
        'companies': CompanyLogoSerializer(companies, many=True).data,
        'instructors': InstructorSerializer(instructors, many=True).data,
        'testimonials': TestimonialSerializer(testimonials, many=True).data,
        'salaryReveals': SalaryRevealSerializer(salary_reveals, many=True).data,
        'bonuses': BonusSerializer(bonuses, many=True).data,
        'faqs': FAQSerializer(faqs, many=True).data,
        'transformations': TransformationSerializer(transformations, many=True).data,
        'whyDifferentCards': [
            {
                'iconName': card.icon_name,
                'title': card.title,
                'description': card.description,
            }
            for card in why_different_cards
        ],
        'guarantee': None,
    }

    # Add config data if available
    if config:
        response_data['hero'] = {
            'headline': config.hero_headline,
            'subheadline': config.hero_subheadline,
            'videoUrl': config.hero_video_url,
            'posterUrl': config.hero_poster_url or None,
            'ctaText': config.hero_cta_text,
            'ctaHref': config.hero_cta_href,
            'urgencyText': config.hero_urgency_text or None,
            'stats': config.hero_stats,
        }

        response_data['countdown'] = {
            'enrollmentDeadline': config.enrollment_deadline.isoformat(),
            'seatsLeft': config.seats_left,
            'cohortName': config.cohort_name,
            'cohortStartDate': config.cohort_start_date,
        }

        response_data['stats'] = {
            'totalEnrolled': config.total_enrolled,
            'completionRate': config.completion_rate,
            'companiesHiring': config.companies_hiring,
            'averageRating': float(config.average_rating),
        }

        response_data['guarantee'] = {
            'days': config.guarantee_days,
        }

        response_data['contact'] = {
            'email': config.contact_email,
            'phone': config.contact_phone,
            'footerTagline': config.footer_tagline,
        }

        # Why Different section config
        if config.why_different_video_url:
            response_data['whyDifferent'] = {
                'videoUrl': config.why_different_video_url,
                'videoThumbnail': config.why_different_video_thumbnail or None,
                'presenterName': config.why_different_presenter_name or None,
                'presenterTitle': config.why_different_presenter_title or None,
            }

    return Response(response_data)

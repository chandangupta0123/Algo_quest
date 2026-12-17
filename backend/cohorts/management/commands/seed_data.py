# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from django.core.management.base import BaseCommand
from cohorts.models import Cohort, PricingPlan
from content.models import (
    Instructor,
    Testimonial,
    FAQ,
    PainPoint,
    Transformation,
    Achievement,
    WhyDifferentCard,
    MentorInsight,
)


class Command(BaseCommand):
    help = 'Seed the database with initial data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')

        # Create cohorts
        self.create_cohorts()

        # Create pricing plans
        self.create_pricing_plans()

        # Link cohorts to content (must run after seed_landing_content)
        self.link_cohort_content()

        self.stdout.write(self.style.SUCCESS('Successfully seeded database!'))

    def create_cohorts(self):
        cohorts_data = [
            {
                'name': 'AI Engineer Cohort',
                'slug': 'ai-engineer',
                'description': 'Master the skills to build and deploy production-ready AI systems',
                'long_description': 'Become a skilled AI Engineer capable of designing, building, and deploying production-ready AI systems. Learn from industry experts and work on real-world projects.',
                'icon': '',
                'color': 'from-purple-500 to-indigo-600',
                'image': 'https://placehold.co/600x400/4c1d95/e9d5ff.png?text=AI%0AEngineering&font=roboto',
                'hero_video_url': '',
                'duration': '12 weeks',
                'level': 'Intermediate',
                'enrolled_count': 2847,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '12-week intensive program',
                    'Live sessions with industry experts',
                    'Hands-on projects',
                    '1:1 mentorship',
                    'Career support',
                    'Certificate of completion'
                ],
                'curriculum': [
                    {
                        'title': 'Foundation',
                        'topics': ['Python for AI', 'Mathematics for ML', 'Data Processing']
                    },
                    {
                        'title': 'Machine Learning',
                        'topics': ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation']
                    },
                    {
                        'title': 'Deep Learning',
                        'topics': ['Neural Networks', 'CNNs', 'RNNs & Transformers']
                    },
                    {
                        'title': 'Production AI',
                        'topics': ['MLOps', 'Model Deployment', 'Monitoring & Scaling']
                    }
                ],
                # Why Different section config
                'why_different_video_url': 'https://www.youtube.com/embed/mCGEOYzRalQ',
                'why_different_video_thumbnail': 'https://img.youtube.com/vi/mCGEOYzRalQ/maxresdefault.jpg',
                'why_different_presenter_name': 'Swapnil Daga',
                'why_different_presenter_title': 'Ex-Apple, Google London • IIIT Hyderabad Alumni',
            },
            {
                'name': 'System Design Cohort',
                'slug': 'system-design',
                'description': 'Learn to design scalable, reliable, and maintainable systems',
                'long_description': 'Master the art of designing large-scale distributed systems. Learn the principles and patterns used by top tech companies to build systems that serve millions of users.',
                'icon': '',
                'color': 'from-emerald-500 to-teal-600',
                'image': 'https://placehold.co/600x400/064e3b/a7f3d0.png?text=System%0ADesign&font=roboto',
                'hero_video_url': '',
                'duration': '10 weeks',
                'level': 'Advanced',
                'enrolled_count': 1923,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '10-week comprehensive program',
                    'Real case studies',
                    'Architecture reviews',
                    'Mock interviews',
                    'Industry mentors',
                    'Interview preparation'
                ],
                'curriculum': [
                    {
                        'title': 'Fundamentals',
                        'topics': ['Scalability', 'Load Balancing', 'Caching']
                    },
                    {
                        'title': 'Data Systems',
                        'topics': ['Databases', 'Data Partitioning', 'Replication']
                    },
                    {
                        'title': 'Distributed Systems',
                        'topics': ['CAP Theorem', 'Consensus', 'Message Queues']
                    },
                    {
                        'title': 'Case Studies',
                        'topics': ['URL Shortener', 'Twitter', 'Netflix']
                    }
                ],
                # Why Different section config
                'why_different_video_url': 'https://www.youtube.com/embed/mCGEOYzRalQ',
                'why_different_video_thumbnail': 'https://img.youtube.com/vi/mCGEOYzRalQ/maxresdefault.jpg',
                'why_different_presenter_name': 'Swapnil Daga',
                'why_different_presenter_title': 'Ex-Apple, Google London • IIIT Hyderabad Alumni',
            },
            {
                'name': 'AI Development Cohort',
                'slug': 'ai-development',
                'description': 'Build intelligent applications using cutting-edge AI technologies',
                'long_description': 'Learn to integrate AI capabilities into applications. Master LLMs, prompt engineering, RAG, and build AI-powered products that users love.',
                'icon': '',
                'color': 'from-gray-500 to-gray-600',
                'image': 'https://placehold.co/600x400/7c2d12/fed7aa.png?text=AI%0ADevelopment&font=roboto',
                'hero_video_url': 'https://d1lrk9cp1c3gxw.cloudfront.net/static/nurture/images/optimized/hero-video.mp4',
                'duration': '8 weeks',
                'level': 'Beginner',
                'enrolled_count': 3156,
                'start_date': 'Feb 1, 2025',
                'price': 35400,
                'original_price': 60000,
                'features': [
                    '8-week practical program',
                    'Project-based learning',
                    'AI tools & frameworks',
                    'Community access',
                    'Portfolio projects',
                    'Job referrals'
                ],
                'curriculum': [
                    {
                        'title': 'AI Fundamentals',
                        'topics': ['LLM Basics', 'Prompt Engineering', 'API Integration']
                    },
                    {
                        'title': 'Building with AI',
                        'topics': ['RAG Systems', 'Vector Databases', 'Embeddings']
                    },
                    {
                        'title': 'Advanced Techniques',
                        'topics': ['Fine-tuning', 'Agents', 'Function Calling']
                    },
                    {
                        'title': 'Production',
                        'topics': ['Cost Optimization', 'Safety & Guardrails', 'Deployment']
                    }
                ],
                # Why Different section config
                'why_different_video_url': 'https://www.youtube.com/embed/mCGEOYzRalQ',
                'why_different_video_thumbnail': 'https://img.youtube.com/vi/mCGEOYzRalQ/maxresdefault.jpg',
                'why_different_presenter_name': 'Swapnil Daga',
                'why_different_presenter_title': 'Ex-Apple, Google London • IIIT Hyderabad Alumni',
                # Program Overview video
                'program_overview_video_url': 'https://www.youtube.com/watch?v=xXGtB9DKgSM',
                'program_overview_video_title': 'Complete Program Curriculum Walkthrough',
                'program_overview_video_subtitle': 'Learn what you\'ll master in this cohort',
                # Mentor Insights config
                'mentor_insights_headline': 'Learn the Mindset of Top 1% Engineers',
                'mentor_insights_subtitle': 'Direct insights on career, scale, and the future of tech from industry leaders',
            }
        ]

        for cohort_data in cohorts_data:
            cohort, created = Cohort.objects.update_or_create(
                slug=cohort_data['slug'],
                defaults=cohort_data
            )
            status = 'Created' if created else 'Updated'
            self.stdout.write(f'  {status} cohort: {cohort.name}')

    def create_pricing_plans(self):
        # Default pricing plan template (same for all cohorts initially)
        pricing_plans_template = [
            {
                'plan_id': 'upfront',
                'name': 'Pay Upfront',
                'badge': 'SAVE 50%',
                'original_price': 60000,
                'price': 30000,
                'price_per_month': None,
                'gst_rate': 0.18,
                'total': 35400,
                'description': 'One-time payment',
                'highlight': True,
                'display_order': 1
            },
            {
                'plan_id': 'monthly',
                'name': 'Monthly EMI',
                'badge': 'SAVE 25%',
                'original_price': 60000,
                'price': None,
                'price_per_month': 15000,
                'gst_rate': 0.18,
                'total': 17700,
                'description': 'First Payment',
                'highlight': False,
                'display_order': 2
            },
            {
                'plan_id': 'trial',
                'name': 'Starter Access',
                'badge': '2-WEEK TRIAL',
                'original_price': None,
                'price': 5000,
                'price_per_month': None,
                'gst_rate': 0.18,
                'total': 5900,
                'description': 'Limited access, non-refundable',
                'highlight': False,
                'display_order': 3
            }
        ]

        # Create pricing plans for each active cohort
        cohorts = Cohort.objects.filter(is_active=True)
        for cohort in cohorts:
            for plan_data in pricing_plans_template:
                plan, created = PricingPlan.objects.update_or_create(
                    cohort=cohort,
                    plan_id=plan_data['plan_id'],
                    defaults=plan_data
                )
                status = 'Created' if created else 'Updated'
                self.stdout.write(f'  {status} pricing plan: {cohort.name} - {plan.name}')

    def link_cohort_content(self):
        """Link cohorts to their ManyToMany content relationships."""
        # Check if content exists
        if not Instructor.objects.exists():
            self.stdout.write(self.style.WARNING(
                '  Content not found. Run seed_landing_content first, then run this command again.'
            ))
            return

        # Get all content
        all_instructors = list(Instructor.objects.filter(is_active=True))
        all_testimonials = list(Testimonial.objects.filter(is_active=True).order_by('display_order'))
        all_faqs = list(FAQ.objects.filter(is_active=True).order_by('display_order'))
        all_pain_points = list(PainPoint.objects.filter(is_active=True).order_by('display_order'))
        all_transformations = list(Transformation.objects.filter(is_active=True).order_by('display_order'))
        all_achievements = list(Achievement.objects.filter(is_active=True).order_by('display_order'))
        all_why_different_cards = list(WhyDifferentCard.objects.filter(is_active=True).order_by('display_order'))
        all_mentor_insights = list(MentorInsight.objects.filter(is_active=True).order_by('display_order'))

        # AI Engineer Cohort
        try:
            ai_engineer = Cohort.objects.get(slug='ai-engineer')
            ai_engineer.mentors.set(all_instructors)
            ai_engineer.testimonials.set(all_testimonials)  # All 10 testimonials
            ai_engineer.faqs.set(all_faqs)
            ai_engineer.pain_points.set(all_pain_points[:8])  # First 8 (general + AI)
            ai_engineer.transformations.set(all_transformations[:10])  # First 10 (general + AI)
            ai_engineer.achievements.set(all_achievements)  # All 3 achievements
            ai_engineer.why_different_cards.set(all_why_different_cards)
            self.stdout.write(f'  Linked content for: {ai_engineer.name}')
        except Cohort.DoesNotExist:
            pass

        # System Design Cohort
        try:
            system_design = Cohort.objects.get(slug='system-design')
            system_design.mentors.set(all_instructors)
            system_design.testimonials.set(all_testimonials[:5])  # First 5 testimonials
            system_design.faqs.set(all_faqs)
            # System design pain points: first 4 general + last 4 system design specific (indices 0-3 and 8-11)
            sd_pain_points = all_pain_points[:4] + all_pain_points[8:12]
            system_design.pain_points.set(sd_pain_points)
            # System design transformations: first 5 general + last 5 system design specific (indices 0-4 and 10-14)
            sd_transformations = all_transformations[:5] + all_transformations[10:15]
            system_design.transformations.set(sd_transformations)
            system_design.achievements.clear()  # No achievements for system design
            system_design.why_different_cards.set(all_why_different_cards)
            self.stdout.write(f'  Linked content for: {system_design.name}')
        except Cohort.DoesNotExist:
            pass

        # AI Development Cohort
        try:
            ai_dev = Cohort.objects.get(slug='ai-development')
            ai_dev.mentors.set(all_instructors)
            ai_dev.testimonials.set(all_testimonials[:5])  # First 5 testimonials
            ai_dev.faqs.set(all_faqs)
            ai_dev.pain_points.set(all_pain_points[:8])  # First 8 (general + AI)
            ai_dev.transformations.set(all_transformations[:10])  # First 10 (general + AI)
            ai_dev.achievements.clear()  # No achievements for AI dev
            ai_dev.why_different_cards.set(all_why_different_cards)
            ai_dev.mentor_insights.set(all_mentor_insights)  # All 5 mentor insights
            self.stdout.write(f'  Linked content for: {ai_dev.name}')
        except Cohort.DoesNotExist:
            pass

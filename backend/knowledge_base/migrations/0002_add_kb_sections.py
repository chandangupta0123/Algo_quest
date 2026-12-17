import django.db.models.deletion
from django.db import migrations, models


def create_default_sections(apps, schema_editor):
    """Move existing articles into a default 'General' section per KB."""
    KnowledgeBase = apps.get_model('knowledge_base', 'KnowledgeBase')
    KnowledgeBaseSection = apps.get_model('knowledge_base', 'KnowledgeBaseSection')
    KnowledgeBaseArticle = apps.get_model('knowledge_base', 'KnowledgeBaseArticle')

    for kb in KnowledgeBase.objects.all():
        articles = KnowledgeBaseArticle.objects.filter(knowledge_base=kb)
        if articles.exists():
            section = KnowledgeBaseSection.objects.create(
                knowledge_base=kb,
                title='General',
                order=0,
                is_active=True,
            )
            articles.update(section=section)


class Migration(migrations.Migration):

    dependencies = [
        ("knowledge_base", "0001_initial"),
    ]

    operations = [
        # 1. Create the section table
        migrations.CreateModel(
            name="KnowledgeBaseSection",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                ("title", models.CharField(max_length=255)),
                (
                    "order",
                    models.PositiveIntegerField(
                        default=0,
                        help_text="Display order — lower number appears first.",
                    ),
                ),
                ("is_active", models.BooleanField(default=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                (
                    "knowledge_base",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="sections",
                        to="knowledge_base.knowledgebase",
                    ),
                ),
            ],
            options={
                "verbose_name": "Section",
                "verbose_name_plural": "Sections",
                "db_table": "knowledge_base_sections",
                "ordering": ["order", "created_at"],
            },
        ),
        # 2. Add nullable section FK to articles
        migrations.AddField(
            model_name="knowledgebasearticle",
            name="section",
            field=models.ForeignKey(
                null=True,
                blank=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name="articles",
                to="knowledge_base.knowledgebasesection",
            ),
        ),
        # 3. Migrate existing articles into default sections
        migrations.RunPython(create_default_sections, migrations.RunPython.noop),
        # 4. Remove old knowledge_base FK
        migrations.RemoveField(
            model_name="knowledgebasearticle",
            name="knowledge_base",
        ),
        # 5. Make section NOT NULL
        migrations.AlterField(
            model_name="knowledgebasearticle",
            name="section",
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name="articles",
                to="knowledge_base.knowledgebasesection",
            ),
        ),
    ]

from django.db import migrations, models
class Migration(migrations.Migration):
    dependencies = [
        ('curriculum', '0010_discussion_models'),
    ]
    operations = [
        migrations.AddField(
            model_name='lessonpost',
            name='edit_count',
            field=models.PositiveSmallIntegerField(
                default=0,
                help_text='Number of times this post has been edited (max 2).'
            ),
        ),
        migrations.AddField(
            model_name='lessonreply',
            name='edit_count',
            field=models.PositiveSmallIntegerField(
                default=0,
                help_text='Number of times this reply has been edited (max 2).'
            ),
        ),
    ]

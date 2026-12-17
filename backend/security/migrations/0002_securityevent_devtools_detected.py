from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("security", "0001_initial"),
    ]

    operations = [
        migrations.AlterField(
            model_name="securityevent",
            name="event_type",
            field=models.CharField(
                choices=[
                    ("screen_share_attempt", "Screen Share Attempt"),
                    ("screen_share_active", "Screen Share Active"),
                    ("screen_share_ended", "Screen Share Ended"),
                    ("tab_hidden", "Tab Hidden"),
                    ("window_blur", "Window Blur"),
                    ("printscreen_attempt", "PrintScreen Attempt"),
                    ("right_click_blocked", "Right Click Blocked"),
                    ("devtools_detected", "DevTools Detected"),
                ],
                max_length=50,
            ),
        ),
    ]

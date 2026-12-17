# Generated manually for cohort-specific pricing plans

from django.db import migrations, models
import django.db.models.deletion


def clear_pricing_plans(apps, schema_editor):
    """Clear existing global pricing plans before adding cohort FK."""
    PricingPlan = apps.get_model('cohorts', 'PricingPlan')
    PricingPlan.objects.all().delete()


def noop(apps, schema_editor):
    """No-op for reverse migration."""
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('cohorts', '0001_initial'),
    ]

    operations = [
        # Step 1: Clear existing pricing plans (they need to be recreated per cohort)
        migrations.RunPython(clear_pricing_plans, noop),

        # Step 2: Remove unique constraint on plan_id
        migrations.AlterField(
            model_name='pricingplan',
            name='plan_id',
            field=models.CharField(max_length=50),
        ),

        # Step 3: Add cohort foreign key (nullable first)
        migrations.AddField(
            model_name='pricingplan',
            name='cohort',
            field=models.ForeignKey(
                null=True,
                on_delete=django.db.models.deletion.CASCADE,
                related_name='pricing_plans',
                to='cohorts.cohort',
            ),
        ),

        # Step 4: Make cohort non-nullable (data is already cleared)
        migrations.AlterField(
            model_name='pricingplan',
            name='cohort',
            field=models.ForeignKey(
                on_delete=django.db.models.deletion.CASCADE,
                related_name='pricing_plans',
                to='cohorts.cohort',
            ),
        ),

        # Step 5: Add unique_together constraint
        migrations.AlterUniqueTogether(
            name='pricingplan',
            unique_together={('cohort', 'plan_id')},
        ),
    ]

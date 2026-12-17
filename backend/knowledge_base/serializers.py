# Copyright 2026 AlgoUniversity YC S21
# SPDX-License-Identifier: Apache-2.0
from rest_framework import serializers
from .models import KnowledgeBase, KnowledgeBaseSection, KnowledgeBaseArticle


class KnowledgeBaseArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = KnowledgeBaseArticle
        fields = ['id', 'title', 'content', 'order', 'created_at', 'updated_at']

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'title': instance.title,
            'content': instance.content,
            'order': instance.order,
            'createdAt': instance.created_at.isoformat(),
            'updatedAt': instance.updated_at.isoformat(),
        }


class KnowledgeBaseSectionSerializer(serializers.ModelSerializer):
    articles = serializers.SerializerMethodField()

    class Meta:
        model = KnowledgeBaseSection
        fields = ['id', 'title', 'order', 'articles']

    def get_articles(self, obj):
        qs = obj.articles.filter(is_published=True).order_by('order', 'created_at')
        return KnowledgeBaseArticleSerializer(qs, many=True).data

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'title': instance.title,
            'order': instance.order,
            'articles': self.get_articles(instance),
        }


class KnowledgeBaseSerializer(serializers.ModelSerializer):
    sections = serializers.SerializerMethodField()

    class Meta:
        model = KnowledgeBase
        fields = ['id', 'title', 'description', 'sections']

    def get_sections(self, obj):
        qs = obj.sections.filter(is_active=True).order_by('order', 'created_at')
        return KnowledgeBaseSectionSerializer(qs, many=True).data

    def to_representation(self, instance):
        return {
            'id': instance.id,
            'title': instance.title,
            'description': instance.description,
            'sections': self.get_sections(instance),
        }

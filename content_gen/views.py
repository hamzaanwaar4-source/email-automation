import os
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from openai import OpenAI
from .models import ContentPiece
from .serializers import ContentPieceSerializer

class GenerateContentView(APIView):
    """
    Handles AI content generation using OpenAI with a fallback mock system.
    """
    
    def post(self, request):
        topic = request.data.get('topic')
        content_type = request.data.get('type', 'BLOG')
        platform = request.data.get('platform', 'General')
        
        if not topic:
            return Response({"error": "Topic is required"}, status=status.HTTP_400_BAD_REQUEST)
            
        generated_text = self._generate_ai_content(topic, content_type, platform)
        
        content = ContentPiece.objects.create(
            topic=topic,
            type=content_type,
            body=generated_text,
            keywords=topic,
            platform=platform
        )
        
        return Response(ContentPieceSerializer(content).data)

    def _generate_ai_content(self, topic, type, platform):
        api_key = os.getenv('OPENAI_API_KEY')
        if not api_key:
            return self._get_mock_fallback(topic, type, platform)

        try:
            client = OpenAI(api_key=api_key)
            prompt = f"Write a professional {type} about '{topic}' for {platform}. Make it engaging."
            
            completion = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=300
            )
            return completion.choices[0].message.content.strip()
        except Exception as e:
            return f"Error generating content: {str(e)}"

    def _get_mock_fallback(self, topic, type, platform):
        if type == 'SOCIAL':
            return f"🚀 Exciting news about #{topic}! We're leading the way in {platform}. #Tech #AI #Growth"
        return f"## The Future of {topic}\n\nAnalyzing how {topic} influences the current market landscape... (Demo Mode)"

class ListContentView(APIView):
    def get(self, request):
        content = ContentPiece.objects.all().order_by('-created_at')
        return Response(ContentPieceSerializer(content, many=True).data)

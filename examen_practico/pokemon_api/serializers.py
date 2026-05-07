from rest_framework import serializers
from .models import Pokemon

class PokemonSerializer(serializers.ModelSerializer):

    class Meta:
        model = Pokemon
        fields = [
            'id','nombre','altura','peso','tipo','descripcion','fecha_registro'
        ]

    def create(self, validated_data):
        return Pokemon.objects.create(**validated_data)
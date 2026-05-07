from django.db import models

# Create your models here.
class Pokemon(models.Model):

    nombre = models.CharField(max_length=150)
    altura = models.FloatField()
    peso = models.FloatField()
    tipo = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True, null=True)
    fecha_registro = models.DateTimeField(auto_now_add=True)

    # Métodos del modelo (pueden estar vacíos)
    def vender(self):
        pass

    def reabastecer(self):
        pass

    def __str__(self):
        return f"{self.nombre} - {self.tipo}"
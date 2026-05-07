import { useState, useEffect } from 'react';
import { read, create, update, deleteM } from '../services/api';
import DataTable from 'react-data-table-component';
import 'bootstrap/dist/css/bootstrap.min.css';
import toast, { Toaster } from 'react-hot-toast';

export default function PokemonesApp({ onLogout }) {
    const [pokemones, setPokemones] = useState([]);

    const estadoInicial = {
        nombre: "",
        altura: "",
        peso: "",
        tipo: "",
        descripcion: "",
    };

    const [formData, setFormData] = useState(estadoInicial);
    const [editandoId, setEditandoId] = useState(null);
    const [filtro, setFiltro] = useState('');
    const [cargandoTabla, setCargandoTabla] = useState(false);
    const [cargandoGuardar, setCargandoGuardar] = useState(false);
    const [erroresBackend, setErroresBackend] = useState({});

    useEffect(() => {
        cargarPokemones();
    }, []);

    const cargarPokemones = async () => {
        setCargandoTabla(true);

        try {
            const respuesta = await read();
            setPokemones(respuesta.data);
        } catch (error) {
            toast.error("Error al obtener los datos");
        } finally {
            setCargandoTabla(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setCargandoGuardar(true);
        setErroresBackend({});

        const dataToSend = {
            nombre: formData.nombre,
            altura: formData.altura,
            peso: formData.peso,
            tipo: formData.tipo,
            descripcion: formData.descripcion,
        };

        try {
            if (editandoId) {
                await update(editandoId, dataToSend);
                toast.success("Pokemon actualizado");
            } else {
                await create(dataToSend);
                toast.success("Pokemon creado");
            }

            setFormData(estadoInicial);
            setEditandoId(null);
            cargarPokemones();

        } catch (error) {
            if (error.response?.data) {
                setErroresBackend(error.response.data);
                toast.error("Corrige los errores");
            } else {
                toast.error("Error de conexión");
            }
        } finally {
            setCargandoGuardar(false);
        }
    };

    const prepararEdicion = (producto) => {
        setFormData({
            nombre: producto.nombre,
            altura: producto.altura,
            peso: producto.peso,
            tipo: producto.tipo,
            descripcion: producto.descripcion,
        });

        setEditandoId(producto.id);

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleEliminar = async (id) => {
        if (window.confirm("¿Eliminar pokemon?")) {

            const toastId = toast.loading("Eliminando...");

            try {
                await deleteM(id);

                toast.success("Eliminado", {
                    id: toastId
                });

                cargarPokemones();

            } catch {

                toast.error("Error al eliminar", {
                    id: toastId
                });
            }
        }
    };

    const pokemonesFiltrados = pokemones.filter(
        (p) =>
            p.nombre.toLowerCase().includes(filtro.toLowerCase()) ||
            p.tipo.toLowerCase().includes(filtro.toLowerCase())
    );

    const columnas = [
        {
            name: 'Nombre',
            selector: row => row.nombre,
            sortable: true,
            wrap: true
        },
        {
            name: 'Altura',
            selector: row => `${row.altura} m`,
            sortable: true
        },
        {
            name: 'Peso',
            selector: row => `${row.peso} kg`,
            sortable: true
        },
        {
            name: 'Tipo',
            selector: row => row.tipo,
            sortable: true,
            wrap: true
        },
        {
            name: 'Descripcion',
            selector: row => row.descripcion,
            sortable: true,
            hide: 'md'
        },
        {
            name: 'Acciones',
            cell: row => (
                <div className="d-flex flex-column flex-md-row gap-2 py-2">
                    <button
                        className="btn btn-warning btn-sm"
                        onClick={() => prepararEdicion(row)}
                    >
                        ✏️
                    </button>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleEliminar(row.id)}
                    >
                        🗑️
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="container-fluid py-3 px-2 px-md-4 bg-light min-vh-100">
            <Toaster />

            {/* HEADER */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4">
                <h2 className="fw-bold text-center text-md-start m-0">
                    Gestión de Pokemones
                </h2>
            </div>

            <div className="row g-4">

                {/* FORMULARIO */}
                <div className="col-12 col-xl-4">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body">

                            <h4 className="mb-4 text-center">
                                {editandoId ? 'Editar Pokemon' : 'Nuevo Pokemon'}
                            </h4>

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Nombre
                                    </label>

                                    <input
                                        name="nombre"
                                        placeholder="Nombre del pokemon"
                                        className="form-control"
                                        value={formData.nombre}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="row">

                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Altura
                                        </label>

                                        <input
                                            name="altura"
                                            type="number"
                                            step="0.1"
                                            placeholder="0.0"
                                            className="form-control"
                                            value={formData.altura}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="col-12 col-md-6 mb-3">
                                        <label className="form-label fw-semibold">
                                            Peso
                                        </label>

                                        <input
                                            name="peso"
                                            type="number"
                                            step="0.1"
                                            placeholder="0.0"
                                            className="form-control"
                                            value={formData.peso}
                                            onChange={handleChange}
                                        />
                                    </div>

                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-semibold">
                                        Tipo
                                    </label>

                                    <input
                                        name="tipo"
                                        placeholder="Tipo del pokemon"
                                        className="form-control"
                                        value={formData.tipo}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-semibold">
                                        Descripción
                                    </label>

                                    <textarea
                                        name="descripcion"
                                        placeholder="Descripción"
                                        className="form-control"
                                        rows="4"
                                        value={formData.descripcion}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    className="btn btn-success w-100"
                                    disabled={cargandoGuardar}
                                >
                                    {
                                        cargandoGuardar
                                            ? "Guardando..."
                                            : editandoId
                                                ? "Actualizar"
                                                : "Guardar"
                                    }
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

                {/* TABLA */}
                <div className="col-12 col-xl-8">

                    <div className="card shadow border-0 rounded-4">

                        <div className="card-body">

                            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-3">

                                <h4 className="m-0">
                                    Lista de Pokemones
                                </h4>

                                <input
                                    placeholder="Buscar pokemon..."
                                    className="form-control"
                                    style={{ maxWidth: '300px' }}
                                    value={filtro}
                                    onChange={(e) => setFiltro(e.target.value)}
                                />

                            </div>

                            <div className="table-responsive">

                                <DataTable
                                    columns={columnas}
                                    data={pokemonesFiltrados}
                                    pagination
                                    progressPending={cargandoTabla}
                                    responsive
                                    highlightOnHover
                                    striped
                                    dense
                                    noDataComponent="No hay pokemones registrados"
                                />

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}
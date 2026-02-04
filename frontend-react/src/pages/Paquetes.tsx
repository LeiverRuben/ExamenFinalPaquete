import { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

interface Paquete {
    id: number;
    codigoSeguimiento: string;
    origen: string;
    destino: string;
    estado: string;
    fechaCreacion: string;
}

const Paquetes = () => {
    const [paquetes, setPaquetes] = useState<Paquete[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user, logout } = useAuth();

    const fetchPaquetes = async () => {
        try {
            setLoading(true);
            const res = await api.get('/paquetes');
            setPaquetes(res.data);
            setError('');
        } catch (error) {
            console.error(error);
            setError('Error al cargar los paquetes. Verifique que el backend esté funcionando.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaquetes();
    }, []);

    const handleDelete = async (id: number) => {
        if (confirm('¿Estás seguro?')) {
            try {
                await api.delete(`/paquetes/${id}`);
                fetchPaquetes();
            } catch (err) {
                alert('No se pudo eliminar el paquete.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <nav className="bg-indigo-600 shadow-lg px-8 py-4 flex justify-between items-center text-white">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
                        <span className="text-xl">📦</span>
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight">Portal Paquetes</h1>
                        <p className="text-xs text-indigo-200">Panel de Administración</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium">{user?.username}</p>
                        <p className="text-xs text-purple-300 uppercase">{user?.role}</p>
                    </div>
                    <div className="h-8 w-px bg-white/10"></div>
                    <div className="flex gap-3">
                        <Link to="/paquetes/new" className="px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-lg text-sm font-medium transition shadow-sm hover:shadow-md flex items-center gap-2">
                            <span>+ Nuevo</span>
                        </Link>
                        <button onClick={logout} className="px-4 py-2 bg-red-500/80 hover:bg-red-600/90 text-white rounded-lg text-sm font-medium transition shadow-sm">
                            Salir
                        </button>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto p-8">
                {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6">{error}</div>}

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Código</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Origen</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Destino</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha Creación</th>
                                {user?.role === 'ADMIN' && <th className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                <tr><td colSpan={7} className="p-8 text-center text-gray-500">Cargando...</td></tr>
                            ) : paquetes.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-8 text-center text-gray-500">No hay paquetes registrados.</td>
                                </tr>
                            ) : (
                                paquetes.map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 text-gray-600">{p.id}</td>
                                        <td className="p-4 font-medium text-gray-800">{p.codigoSeguimiento}</td>
                                        <td className="p-4 text-gray-600">{p.origen}</td>
                                        <td className="p-4 text-gray-600">{p.destino}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold
                                                ${p.estado === 'ENTREGADO' ? 'bg-green-100 text-green-700' :
                                                    p.estado === 'EN_CAMINO' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {p.estado}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-500 text-sm">{new Date(p.fechaCreacion).toLocaleString()}</td>
                                        {user?.role === 'ADMIN' && (
                                            <td className="p-4 flex gap-2">
                                                <Link to={`/paquetes/${p.id}/edit`} className="text-indigo-600 hover:text-indigo-800 font-medium text-sm">Editar</Link>
                                                <button onClick={() => handleDelete(p.id)} className="text-red-500 hover:text-red-700 font-medium text-sm">Eliminar</button>
                                            </td>
                                        )}
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

export default Paquetes;

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api';
import { useNavigate, useParams, Link } from 'react-router-dom';

interface PaqueteFormInputs {
    origen: string;
    destino: string;
    estado: string;
}

const PaqueteEdit = () => {
    const { id } = useParams();
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<PaqueteFormInputs>();
    const [serverError, setServerError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPaquete = async () => {
            try {
                const res = await api.get(`/paquetes/${id}`);
                setValue('origen', res.data.origen);
                setValue('destino', res.data.destino);
                setValue('estado', res.data.estado);
            } catch (err) {
                setServerError('No se pudo cargar el paquete.');
            }
        };
        fetchPaquete();
    }, [id, setValue]);

    const onSubmit = async (data: PaqueteFormInputs) => {
        try {
            await api.put(`/paquetes/${id}`, data);
            navigate('/paquetes');
        } catch (err: any) {
            setServerError('Error al actualizar.');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Editar Paquete #{id}</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Origen</label>
                        <input className="input-field" {...register('origen', { required: 'Requerido' })} />
                        {errors.origen && <p className="text-red-500 text-xs mt-1">Requerido</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Destino</label>
                        <input className="input-field" {...register('destino', { required: 'Requerido' })} />
                        {errors.destino && <p className="text-red-500 text-xs mt-1">Requerido</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Estado</label>
                        <select className="input-field" {...register('estado', { required: 'Requerido' })}>
                            <option value="PREPARACION">En Preparación</option>
                            <option value="EN_CAMINO">En Camino</option>
                            <option value="ENTREGADO">Entregado</option>
                        </select>
                    </div>

                    {serverError && <div className="p-3 bg-red-100 text-red-700 rounded text-sm text-center">{serverError}</div>}

                    <div className="flex gap-4 pt-4">
                        <Link to="/paquetes" className="flex-1 py-2 text-center border rounded-lg text-gray-600 hover:bg-gray-50 transition">Cancelar</Link>
                        <button type="submit" className="flex-1 btn-primary">Actualizar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaqueteEdit;

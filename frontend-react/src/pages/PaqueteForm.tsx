import { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api';
import { useNavigate, Link } from 'react-router-dom';

interface PaqueteFormInputs {
    codigoSeguimiento: string;
    origen: string;
    destino: string;
    estado: string;
}

const PaqueteForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<PaqueteFormInputs>();
    const [serverError, setServerError] = useState('');
    const navigate = useNavigate();

    const onSubmit = async (data: PaqueteFormInputs) => {
        try {
            await api.post('/paquetes', data);
            navigate('/paquetes');
        } catch (err: any) {
            if (err.response?.status === 409) {
                setServerError('El código de seguimiento ya existe.');
            } else {
                setServerError('Error al guardar.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Registrar Paquete</h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Código de Seguimiento</label>
                        <input className="input-field" {...register('codigoSeguimiento', { required: 'Requerido', minLength: 3 })} placeholder="Ej: TRK-001" />
                        {errors.codigoSeguimiento && <p className="text-red-500 text-xs mt-1">{errors.codigoSeguimiento.message || 'Mínimo 3 caracteres'}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Origen</label>
                        <input className="input-field" {...register('origen', { required: 'Requerido' })} placeholder="Ciudad de origen" />
                        {errors.origen && <p className="text-red-500 text-xs mt-1">Requerido</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">Destino</label>
                        <input className="input-field" {...register('destino', { required: 'Requerido' })} placeholder="Ciudad de destino" />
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
                        <button type="submit" className="flex-1 btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PaqueteForm;

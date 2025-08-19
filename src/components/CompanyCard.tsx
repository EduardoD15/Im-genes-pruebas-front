import React from 'react';
import type { Company } from '../types/company';
import { Building, Calendar, Edit, Trash2 } from 'lucide-react';

interface CompanyCardProps {
  company: Company;
  onEdit: (company: Company) => void;
  onDelete: (id: number) => void;
}

const CompanyCard: React.FC<CompanyCardProps> = ({ company, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      {/* Imagen */}
      <div className="h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
        {company.image_url ? (
          <img
            src={company.image_url}
            alt={company.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.parentElement!.innerHTML = `
                <div class="flex items-center justify-center h-full text-gray-400">
                  <svg class="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17l2.5-3.21L14.5 17H9zm8.5-7L15 13.5l-2.5-3.21L10 14H5l3.5-4.5L12 5l5.5 7z"/>
                  </svg>
                </div>
              `;
            }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <Building className="w-12 h-12 mb-2" />
            <span className="text-sm">Sin imagen</span>
          </div>
        )}
      </div>

      {/* Contenido */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {company.name}
        </h3>
        
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Creado: {formatDate(company.created_at)}</span>
        </div>

        {/* Botones de acción */}
        <div className="flex justify-end space-x-2">
          <button
            onClick={() => onEdit(company)}
            className="flex items-center px-3 py-1.5 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            <Edit className="w-4 h-4 mr-1" />
            Editar
          </button>
          <button
            onClick={() => onDelete(company.id)}
            className="flex items-center px-3 py-1.5 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4 mr-1" />
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyCard;
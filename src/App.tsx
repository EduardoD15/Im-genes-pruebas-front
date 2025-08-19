import React, { useState, useEffect, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Plus, Building2 } from 'lucide-react';
import type { Company, CompanyCreate } from './types/company';
import { companyService } from './services/api';
import CompanyCard from './components/CompanyCard';
import CompanyForm from './components/CompanyForm';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [formLoading, setFormLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Cargar empresas
  const loadCompanies = useCallback(async () => {
    try {
      setLoading(true);
      const response = await companyService.getAll();
      if (response.success) {
        setCompanies(response.data);
      } else {
        toast.error(response.message || 'Error al cargar las empresas');
      }
    } catch (error) {
      console.error('Error loading companies:', error);
      toast.error('Error al cargar las empresas');
    } finally {
      setLoading(false);
    }
  }, []);

  // Buscar empresas
  const handleSearch = useCallback(async (query: string) => {
    try {
      setSearchQuery(query);
      setLoading(true);
      const response = await companyService.search(query);
      if (response.success) {
        setCompanies(response.data);
      } else {
        toast.error(response.message || 'Error en la búsqueda');
      }
    } catch (error) {
      console.error('Error searching companies:', error);
      toast.error('Error en la búsqueda');
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear nueva empresa
  const handleCreate = async (data: CompanyCreate) => {
    try {
      setFormLoading(true);
      const response = await companyService.create(data);
      if (response.success) {
        toast.success(response.message || 'Empresa creada correctamente');
        setIsFormOpen(false);
        setEditingCompany(null);
        // Recargar la lista
        if (searchQuery) {
          handleSearch(searchQuery);
        } else {
          loadCompanies();
        }
      } else {
        if (response.errors) {
          // Mostrar errores específicos
          Object.entries(response.errors).forEach(([field, errors]) => {
            errors.forEach(error => toast.error(`${field}: ${error}`));
          });
        } else {
          toast.error(response.message || 'Error al crear la empresa');
        }
      }
    } catch (error: any) {
      console.error('Error creating company:', error);
      if (error.response?.data?.errors) {
        Object.entries(error.response.data.errors).forEach(([field, errors]: [string, any]) => {
          errors.forEach((error: string) => toast.error(`${field}: ${error}`));
        });
      } else {
        toast.error('Error al crear la empresa');
      }
    } finally {
      setFormLoading(false);
    }
  };

  // Actualizar empresa
  const handleUpdate = async (data: CompanyCreate) => {
    if (!editingCompany) return;

    try {
      setFormLoading(true);
      const response = await companyService.partialUpdate(editingCompany.id, {
        name: data.name,
        image: data.image,
      });
      
      if (response.success) {
        toast.success(response.message || 'Empresa actualizada correctamente');
        setIsFormOpen(false);
        setEditingCompany(null);
        // Recargar la lista
        if (searchQuery) {
          handleSearch(searchQuery);
        } else {
          loadCompanies();
        }
      } else {
        if (response.errors) {
          Object.entries(response.errors).forEach(([field, errors]) => {
            errors.forEach(error => toast.error(`${field}: ${error}`));
          });
        } else {
          toast.error(response.message || 'Error al actualizar la empresa');
        }
      }
    } catch (error: any) {
      console.error('Error updating company:', error);
      if (error.response?.data?.errors) {
        Object.entries(error.response.data.errors).forEach(([field, errors]: [string, any]) => {
          errors.forEach((error: string) => toast.error(`${field}: ${error}`));
        });
      } else {
        toast.error('Error al actualizar la empresa');
      }
    } finally {
      setFormLoading(false);
    }
  };

  // Eliminar empresa
  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar esta empresa?')) {
      return;
    }

    try {
      const response = await companyService.delete(id);
      if (response.success) {
        toast.success(response.message || 'Empresa eliminada correctamente');
        // Recargar la lista
        if (searchQuery) {
          handleSearch(searchQuery);
        } else {
          loadCompanies();
        }
      } else {
        toast.error(response.message || 'Error al eliminar la empresa');
      }
    } catch (error) {
      console.error('Error deleting company:', error);
      toast.error('Error al eliminar la empresa');
    }
  };

  // Abrir formulario para editar
  const handleEdit = (company: Company) => {
    setEditingCompany(company);
    setIsFormOpen(true);
  };

  // Abrir formulario para crear
  const handleCreateNew = () => {
    setEditingCompany(null);
    setIsFormOpen(true);
  };

  // Cerrar formulario
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingCompany(null);
  };

  // Cargar empresas al montar el componente
  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#4ade80',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Building2 className="w-8 h-8 text-blue-500 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">
                Gestión de Empresas
              </h1>
            </div>
            <button
              onClick={handleCreateNew}
              className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5 mr-2" />
              Nueva Empresa
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar
            onSearch={handleSearch}
            placeholder="Buscar empresas por nombre..."
            className="max-w-md"
          />
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600">
              Mostrando resultados para: <strong>"{searchQuery}"</strong>
            </p>
          )}
        </div>

        {/* Companies Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner size="lg" />
            <span className="ml-3 text-gray-600">Cargando empresas...</span>
          </div>
        ) : companies.length === 0 ? (
          <div className="text-center py-12">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No hay empresas
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery
                ? 'No se encontraron empresas que coincidan con tu búsqueda.'
                : 'Comienza creando tu primera empresa.'}
            </p>
            <button
              onClick={handleCreateNew}
              className="inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-5 h-5 mr-2" />
              Crear Primera Empresa
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {companies.map((company) => (
                <CompanyCard
                  key={company.id}
                  company={company}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
            
            {/* Stats */}
            <div className="mt-8 text-center text-sm text-gray-600">
              Mostrando {companies.length} empresa{companies.length !== 1 ? 's' : ''}
            </div>
          </>
        )}
      </main>

      {/* Form Modal */}
      <CompanyForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={editingCompany ? handleUpdate : handleCreate}
        company={editingCompany}
        isLoading={formLoading}
      />
    </div>
  );
}

export default App;
'use client';

import { useState, useEffect, useMemo } from 'react';


import RefreshIcon from '@mui/icons-material/Refresh';
import { CircularProgress, IconButton,   } from '@mui/material';
import { SearchBar } from './Components/SearchBar';
import { UserCard } from './Components/UserCard';
import { User, AddUserData } from './user_interfaces';
import { userAPI } from './api';
import AddUserModal from './Components/AddUserModel';

export default function HomePage() {
  const [users, setUsers] = useState<(User | AddUserData)[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [localIdCounter, setLocalIdCounter] = useState(10000);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const userResponse = await userAPI.getUsers();
      // console.log('Fetched users:', userResponse.data);


      //getting the local user list to merge with user list from the api

      const localUsers = users.filter((user): user is AddUserData => 
        'isLocal' in user && user.isLocal === true
      );
      
      setUsers([...userResponse.data, ...localUsers]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    
    const searchLower = searchTerm.toLowerCase();
    return users.filter(user => 
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchLower) ||
      user.company.toLowerCase().includes(searchLower) ||
      user.jobTitle.toLowerCase().includes(searchLower) ||
      user.address.toLowerCase().includes(searchLower)
    );
  }, [users, searchTerm]);

  

  const handleAddUser = (userData: Omit<AddUserData, 'id'>) => {
    const newUser: AddUserData = {
      ...userData,
      id: localIdCounter,
    };
    setUsers(prev => [ ...prev, newUser]);
    setLocalIdCounter(prev => prev + 1);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  const handleRefresh = () => {
    fetchUsers();
  };

  if (loading && users.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <CircularProgress size={48} />
          <p className="mt-4 text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
              User Management
            </h1>
            <div className="flex items-center space-x-3">
              <IconButton
                onClick={handleRefresh}
                disabled={loading}
                className="bg-white shadow-sm hover:shadow-md"
                color="primary"
              >
                <RefreshIcon className={loading ? 'animate-spin' : ''} />
              </IconButton>
          <button
          onClick={() => setIsModalOpen(true)}
          className='capitalize bg-blue-500 text-white px-4 py-2 rounded-md shadow-sm hover:bg-blue-600'
          >
         add user
         
        
        
          </button>
              
            </div>
          </div>
          
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-red-800">
              <strong>Error:</strong> {error}
            </p>
          </div>
        )}

        {filteredUsers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onDelete={handleDeleteUser}
              />
            ))}
          </div>
        ) : !loading ? (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <svg className="mx-auto h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <h3 className="text-lg font-medium mb-2">No users found</h3>
              <p className="text-gray-400">
                {searchTerm 
                  ? 'No users match your search criteria'
                  : 'No users available at the moment'
                }
              </p>
            </div>
          </div>
        ) : null}

       

        <AddUserModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddUser={handleAddUser}
        />

        {loading && users.length > 0 && (
          <div className="fixed inset-0 bg-black opacity-80 flex items-center justify-center z-30">
            <div className="flex flex-col items-center  bg-white rounded-lg p-6 shadow-lg" >
              <CircularProgress size={32} />
              <p className="mt-2 text-gray-600">Refreshing...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
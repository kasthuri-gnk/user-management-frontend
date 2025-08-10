
import { AddUserData,  User } from '../user_interfaces';

interface UserCardProps {
  user: User | AddUserData;
  onDelete: (id: number) => void;
}

export const UserCard = ({ user, onDelete }: UserCardProps) => {

  return (
    <div className="relative bg-gradient-to-br from-slate-50 to-white rounded-xl shadow-sm border border-slate-200 p-4 hover:shadow-lg hover:shadow-slate-200/40 transition-all duration-300 group overflow-hidden">
     
      <div className="relative flex justify-between items-center mb-3">
        <div className="flex items-center space-x-3"> 
          
          <div>
            <h3 className="text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">
              {user.firstName} {user.lastName}
            </h3>
          </div>
        </div>
        
        <button
          onClick={() => onDelete(user.id)}
          className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-500 hover:text-red-600 transition-all duration-200 hover:scale-105"
        >
          {/* SVG */}
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="flex items-center space-x-2 text-slate-600">
          <div className="w-4 h-4 bg-emerald-100 rounded flex items-center justify-center flex-shrink-0">
          {/* SVG */}

            <svg className="w-2.5 h-2.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span className="font-medium text-slate-700 truncate">{user.jobTitle}</span>
          <span className="text-slate-400">at</span>
          <span className="text-slate-600 truncate">{user.company}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-slate-600">
          <div className="w-4 h-4 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
          {/* SVG */}

            <svg className="w-2.5 h-2.5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="text-slate-600">{user.address}</span>
        </div>
      </div>
      
    {/* gradient border bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};
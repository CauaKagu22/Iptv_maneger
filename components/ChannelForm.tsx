import React, { useState, useEffect } from 'react';
import type { Channel } from '../types';

interface ChannelFormProps {
  onClose: () => void;
  onAdd: (channel: Omit<Channel, 'id'>) => void;
  onUpdate: (channel: Channel) => void;
  channelToEdit: Channel | null;
}

const InputField = ({ id, label, value, onChange, placeholder, required = false }: {id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string, required?: boolean}) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-text-secondary">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        <div className="mt-1">
            <input
                type="text"
                name={id}
                id={id}
                value={value}
                onChange={onChange}
                className="bg-background-light block w-full rounded-md border-gray-600 shadow-sm focus:border-brand-primary focus:ring-brand-primary sm:text-sm text-text-primary placeholder-text-muted py-2 px-3"
                placeholder={placeholder}
                required={required}
            />
        </div>
    </div>
);

const ChannelForm: React.FC<ChannelFormProps> = ({ onClose, onAdd, onUpdate, channelToEdit }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [logo, setLogo] = useState('');
  const [group, setGroup] = useState('');
  const [tvgId, setTvgId] = useState('');

  const isEditing = !!channelToEdit;

  useEffect(() => {
    if (channelToEdit) {
      setName(channelToEdit.name);
      setUrl(channelToEdit.url);
      setLogo(channelToEdit.logo);
      setGroup(channelToEdit.group);
      setTvgId(channelToEdit.tvgId);
    }
  }, [channelToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !url || !group) {
        alert("Name, URL and Group are required fields.");
        return;
    }

    if (isEditing && channelToEdit) {
      onUpdate({ id: channelToEdit.id, name, url, logo, group, tvgId });
    } else {
      onAdd({ name, url, logo, group, tvgId });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-background-light rounded-lg shadow-xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-text-primary">{isEditing ? 'Edit Channel' : 'Add New Channel'}</h2>
            <p className="mt-1 text-sm text-text-muted">Fill in the details for your IPTV channel.</p>
            <div className="mt-6 space-y-4">
              <InputField id="name" label="Channel Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., BR: A&E" required />
              <InputField id="url" label="Stream URL" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="http://..." required />
              <InputField id="group" label="Group Title" value={group} onChange={(e) => setGroup(e.target.value)} placeholder="e.g., Brazil" required />
              <InputField id="logo" label="Logo URL" value={logo} onChange={(e) => setLogo(e.target.value)} placeholder="http://.../logo.png" />
              <InputField id="tvgId" label="TVG ID" value={tvgId} onChange={(e) => setTvgId(e.target.value)} placeholder="Optional TV Guide ID" />
            </div>
          </div>
          <div className="bg-background-lighter px-6 py-3 flex justify-end space-x-3 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-md text-text-secondary bg-transparent hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background-light focus:ring-brand-light transition-colors duration-200"
            >
              {isEditing ? 'Save Changes' : 'Add Channel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChannelForm;

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SiteData, SiteConfig, Post, Service } from '../types';
import { INITIAL_DATA } from '../constants';

interface SiteContextType {
  data: SiteData;
  updateConfig: (config: SiteConfig) => void;
  addPost: (post: Omit<Post, 'id' | 'date'>) => void;
  updatePost: (id: string, post: Partial<Post>) => void;
  deletePost: (id: string) => void;
  updateService: (id: string, service: Partial<Service>) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('fantastic_clark_data');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('fantastic_clark_data', JSON.stringify(data));
  }, [data]);

  const updateConfig = useCallback((config: SiteConfig) => {
    setData(prev => ({ ...prev, config }));
  }, []);

  const addPost = useCallback((postData: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...postData,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    };
    setData(prev => ({ ...prev, posts: [newPost, ...prev.posts] }));
  }, []);

  const updatePost = useCallback((id: string, postUpdate: Partial<Post>) => {
    setData(prev => ({
      ...prev,
      posts: prev.posts.map(p => p.id === id ? { ...p, ...postUpdate } : p)
    }));
  }, []);

  const deletePost = useCallback((id: string) => {
    setData(prev => ({
      ...prev,
      posts: prev.posts.filter(p => p.id !== id)
    }));
  }, []);

  const updateService = useCallback((id: string, serviceUpdate: Partial<Service>) => {
    setData(prev => ({
      ...prev,
      services: prev.services.map(s => s.id === id ? { ...s, ...serviceUpdate } : s)
    }));
  }, []);

  return (
    <SiteContext.Provider value={{ data, updateConfig, addPost, updatePost, deletePost, updateService }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used within a SiteProvider');
  return context;
};

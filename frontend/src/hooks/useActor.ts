import { useEffect, useState } from 'react';
import { Actor, HttpAgent } from '@dfinity/agent';
import { useInternetIdentity } from './useInternetIdentity';

export const useActor = (canisterId: string, idlFactory: any) => {
  const { identity } = useInternetIdentity();
  const [actor, setActor] = useState<any>(null);

  useEffect(() => {
    const createActor = async () => {
      try {
        const agent = new HttpAgent({
          identity,
          host: process.env.NODE_ENV === 'development' ? 'http://localhost:8000' : 'https://ic0.app',
        });

        if (process.env.NODE_ENV === 'development') {
          await agent.fetchRootKey();
        }

        const actorInstance = Actor.createActor(idlFactory, {
          agent,
          canisterId,
        });

        setActor(actorInstance);
      } catch (error) {
        console.error('Failed to create actor:', error);
      }
    };

    if (identity) {
      createActor();
    }
  }, [identity, canisterId, idlFactory]);

  return actor;
};
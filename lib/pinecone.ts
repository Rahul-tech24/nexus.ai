import { Pinecone } from '@pinecone-database/pinecone';

const globalForPinecone = global as unknown as { pinecone: Pinecone };

const pinecone =
  globalForPinecone.pinecone ||
  new Pinecone({
    apiKey: process.env.PINECONE_API_KEY!,
  });

if (process.env.NODE_ENV !== "production" && typeof window === 'undefined') {
  globalForPinecone.pinecone = pinecone;
}

export const getVectorIndex = () => pinecone.index(process.env.PINECONE_INDEX_NAME!);
export default pinecone;
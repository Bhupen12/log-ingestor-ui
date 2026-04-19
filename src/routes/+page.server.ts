import type { Actions } from './$types';
import { env } from '$env/dynamic/private';

export const actions = {
  searchLog: async (event) => {
  const data = await event.request.formData();
  const searchParams: Record<string, string> = {};

  const message = data.get('message');
  if (message) searchParams.message = message as string;

  const level = data.get('level');
  if (level) searchParams.level = level as string;

  const resourceId = data.get('resourceId');
  if (resourceId) searchParams.resourceId = resourceId as string;

  const traceId = data.get('traceId');
  if (traceId) searchParams.traceId = traceId as string;

  const spanId = data.get('spanId');
  if (spanId) searchParams.spanId = spanId as string;

  const commit = data.get('commit');
  if (commit) searchParams.commit = commit as string;

  const parentResourceId = data.get('parentResourceId');
  if (parentResourceId) searchParams.parentResourceId = parentResourceId as string;

  const timestampStart = data.get('timestampStart');
  if (timestampStart) searchParams.timestampStart = timestampStart as string;

  const timestampEnd = data.get('timestampEnd');
  if (timestampEnd) searchParams.timestampEnd = timestampEnd as string;

  const queryParams = new URLSearchParams(searchParams).toString();
  const uri = `${env.BACKENDURI}/log/search?${queryParams}`;
  console.log(`Fetching logs with URI: ${uri}`);
  const result = await event.fetch(uri, {
    method: 'GET'
  });

  const logs = await result.json();
  return { logs };
  }
} satisfies Actions;
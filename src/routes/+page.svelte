<script lang="ts">
	import { deserialize } from '$app/forms';
	import Button from '$lib/components/ui/button/button.svelte';
	import { Input } from '$lib/components/ui/input';
	import type { LogSearchParams } from '$lib/type';
	import type { ActionResult } from '@sveltejs/kit';

	let searchParams = $state<LogSearchParams>({
		message: '',
		level: '',
		resourceId: '',
		traceId: '',
		spanId: '',
		commit: '',
		parentResourceId: '',
		timestampStart: '',
		timestampEnd: ''
	});

  type LogEntry = {
    level: string;
    message: string;
    resourceId: string;
    timestamp: string;
    traceId?: string;
    spanId?: string;
    commit?: string;
    metadata?: {
      parentResourceId?: string;
    };
  };

  let logs: LogEntry[] = [];

	async function searchLogs() {
		const formData = new FormData();
		for (const [key, value] of Object.entries(searchParams)) {
			formData.append(key, String(value));
		}
		const response = await fetch('?/searchLog', {
			method: 'POST',
			body: formData
		});

		const result: ActionResult = deserialize(await response.text());

		if (result.type === 'success') {
      logs = result.data?.logs.data.logs || [];
		}
	}
</script>

<!-- add ui to search logs based on LogSearchParams -->
<div class="p-4">
	<h1 class="mb-4 text-2xl font-bold">Search Logs</h1>
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2">
		<Input placeholder="Message" bind:value={searchParams.message} />
		<Input placeholder="Level" bind:value={searchParams.level} />
		<Input placeholder="Resource ID" bind:value={searchParams.resourceId} />
		<Input placeholder="Trace ID" bind:value={searchParams.traceId} />
		<Input placeholder="Span ID" bind:value={searchParams.spanId} />
		<Input placeholder="Commit" bind:value={searchParams.commit} />
		<Input placeholder="Parent Resource ID" bind:value={searchParams.parentResourceId} />
		<Input
			type="datetime-local"
			placeholder="Timestamp Start"
			bind:value={searchParams.timestampStart}
		/>
		<Input
			type="datetime-local"
			placeholder="Timestamp End"
			bind:value={searchParams.timestampEnd}
		/>
	</div>
	<Button onclick={searchLogs}>Search</Button>

	<div class="mt-4">
		<p>Search results will be displayed here.</p>
	</div>
</div>


<table>
  <thead>
    <tr>
      <th>Level</th>
      <th>Message</th>
      <th>Resource ID</th>
      <th>Timestamp</th>
      <th>Trace ID</th>
      <th>Span ID</th>
      <th>Commit</th>
      <th>Parent Resource ID</th>
    </tr>
  </thead>
  <tbody>
	{#each logs as log, i (i)}
	  <tr>
		<td>{log.level}</td>
		<td>{log.message}</td>
		<td>{log.resourceId}</td>
		<td>{log.timestamp}</td>
		<td>{log.traceId}</td>
		<td>{log.spanId}</td>
		<td>{log.commit}</td>
		<td>{log.metadata?.parentResourceId}</td>
	  </tr>
	{/each}
  </tbody>
</table>
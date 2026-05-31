// npx tsx migrate.ts

/// <reference types="node" />
import fs from 'fs';
import path from 'path';
import PocketBase from 'pocketbase';
import { parseCsv } from './src/utils/csvParser';
const pb = new PocketBase('http://127.0.0.1:8090');

async function migrate() {
	// Authenticate as admin
	await pb.collection('_superusers').authWithPassword('mfthaulow@gmail.com', 'PocketKiteMaster2020');

	const csvPath = path.resolve('./public/data/pois.csv');
	const raw = fs.readFileSync(csvPath, 'utf-8');
	const pois = parseCsv(raw);

	let success = 0;
	let failed = 0;

	for (const poi of pois) {
		try {
			await pb.collection('Pois').create({
				id: poi.id,
				name: poi.name,
				location: poi.location,
				completed: false,
				notes: '',
			});
			console.log(`✓ ${poi.name}`);
			success++;
		} catch (e) {
			console.error(`✗ ${poi.name}:`, e);
			failed++;
		}
	}

	console.log(`\nDone: ${success} imported, ${failed} failed`);
}

migrate();

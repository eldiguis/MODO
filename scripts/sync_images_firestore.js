const https = require('https');
const fs = require('fs');

const API_KEY = 'AIzaSyAk5S1473MVk82a2tLe6pl40jXfn-SEI1U';
const PROJECT = 'modo-31d0e';

const imageMap = {
  'prod_h_01': 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?auto=format&fit=crop&w=800&q=80',
  'prod_h_02': 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80',
  'prod_h_03': 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
  'prod_h_04': 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
  'prod_h_05': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  'prod_h_06': 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80',
  'prod_h_07': 'https://images.unsplash.com/photo-1565084888279-aca607bb7c54?auto=format&fit=crop&w=800&q=80',
  'prod_h_08': 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
  'prod_h_09': 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80',
  'prod_h_10': 'https://images.unsplash.com/photo-1625910513413-5bc4ec7c2ef0?auto=format&fit=crop&w=800&q=80',
  'prod_m_01': 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80',
  'prod_m_02': 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=800&q=80',
  'prod_m_03': 'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80',
  'prod_m_04': 'https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&w=800&q=80',
  'prod_m_05': 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80',
  'prod_m_06': 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
  'prod_m_07': 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80',
  'prod_m_08': 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80',
  'prod_m_09': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
  'prod_m_10': 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=80',
  'prod_b_01': 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80',
  'prod_b_02': 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80',
  'prod_b_03': 'https://images.unsplash.com/photo-1503944570979-34614e7a3d3c?auto=format&fit=crop&w=800&q=80',
  'prod_b_04': 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80',
  'prod_b_05': 'https://images.unsplash.com/photo-1471286174890-9c112ffca56a?auto=format&fit=crop&w=800&q=80',
  'prod_b_06': 'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80',
  'prod_b_07': 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80',
  'prod_b_08': 'https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=800&q=80',
  'prod_b_09': 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=800&q=80',
  'prod_b_10': 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80',
  'prod_g_01': 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80',
  'prod_g_02': 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80',
  'prod_g_03': 'https://images.unsplash.com/photo-1621452773781-0f992fd1f5c1?auto=format&fit=crop&w=800&q=80',
  'prod_g_04': 'https://images.unsplash.com/photo-1508807526345-15e9b5f4eaff?auto=format&fit=crop&w=800&q=80',
  'prod_g_05': 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?auto=format&fit=crop&w=800&q=80',
  'prod_g_06': 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
  'prod_g_07': 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
  'prod_g_08': 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80',
  'prod_g_09': 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80',
  'prod_g_10': 'https://images.unsplash.com/photo-1519278409-1f56fdda7fe5?auto=format&fit=crop&w=800&q=80',
  'prod_a_01': 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
  'prod_a_02': 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80',
  'prod_a_03': 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80',
  'prod_a_04': 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=800&q=80',
  'prod_a_05': 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
  'prod_a_06': 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80',
  'prod_a_07': 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80',
  'prod_a_08': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  'prod_a_09': 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
  'prod_a_10': 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=800&q=80',
};

function patch(docId, url) {
  return new Promise((resolve, reject) => {
    const fields = {
      image: { stringValue: url },
      imageUrl: { stringValue: url },
      imagen: { stringValue: url }
    };
    const body = JSON.stringify({ fields });
    const path = '/v1/projects/' + PROJECT + '/databases/(default)/documents/productos/' + docId +
      '?updateMask.fieldPaths=image&updateMask.fieldPaths=imageUrl&updateMask.fieldPaths=imagen&key=' + API_KEY;
    const options = {
      hostname: 'firestore.googleapis.com',
      path: path,
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
    };
    const req = https.request(options, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) resolve(docId + ' OK');
        else reject(docId + ' ERR ' + res.statusCode + ': ' + d.substring(0, 100));
      });
    });
    req.on('error', reject);
    req.write(body); req.end();
  });
}

async function main() {
  const ids = Object.keys(imageMap);
  console.log('Syncing ' + ids.length + ' products to Firestore...');
  let ok = 0, errors = [];
  for (const id of ids) {
    try {
      await patch(id, imageMap[id]);
      ok++;
      process.stdout.write('.');
    } catch (e) {
      errors.push(e);
      process.stdout.write('X');
    }
  }
  console.log('\nDone: ' + ok + ' OK, ' + errors.length + ' errors');
  if (errors.length) errors.forEach(e => console.error(e));
}
main();

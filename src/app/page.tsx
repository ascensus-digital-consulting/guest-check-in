'use client';
import { useState } from 'react';
import { Pdf417DetectZXing } from '@/src/components/dev/AutoCameraDetectOnly';

export default function Page() {
  const [memberId, setMemberId] = useState('');
  const [hash, setHash] = useState('');

  return (
    <main className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">PDF417 Scanner PoC</h1>

      {/* Simple form */}
      <form className="space-y-3">
        <div>
          <label className="block text-sm font-medium mb-1">Member ID</label>
          <input
            type="text"
            className="w-full border rounded px-2 py-1 text-sm"
            value={memberId}
            onChange={(e) => setMemberId(e.target.value)}
            placeholder="Enter member ID"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Hash</label>
          <input
            type="text"
            className="w-full border rounded px-2 py-1 text-sm"
            value={hash}
            onChange={(e) => setHash(e.target.value)}
            placeholder="Will populate after scan"
          />
        </div>

        <button
          type="button"
          className="bg-black text-white rounded px-3 py-1 text-sm"
          onClick={() => alert(`Submitted\nMember: ${memberId}\nHash: ${hash}`)}
        >
          Submit
        </button>
      </form>

      {/* Scanner */}
      {memberId ? (
        <Pdf417DetectZXing memberId={memberId} onHash={(h) => setHash(h)} />
      ) : (
        <p className="text-sm text-gray-500">
          Enter a member ID to start scanning.
        </p>
      )}
    </main>
  );
}

import type { HttpAgent } from "@icp-sdk/core/agent";

export class StorageClient {
  private bucketName: string;
  private gatewayUrl: string;
  private canisterId: string;
  private projectId: string;
  private agent: HttpAgent;

  constructor(
    bucketName: string,
    gatewayUrl: string,
    canisterId: string,
    projectId: string,
    agent: HttpAgent,
  ) {
    this.bucketName = bucketName;
    this.gatewayUrl = gatewayUrl;
    this.canisterId = canisterId;
    this.projectId = projectId;
    this.agent = agent;
  }

  async putFile(
    bytes: Uint8Array,
    onProgress?: (progress: number) => void,
  ): Promise<{ hash: string }> {
    const url = `${this.gatewayUrl}/upload`;
    const buffer = bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.byteLength,
    ) as ArrayBuffer;
    const blob = new Blob([buffer]);
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "x-bucket": this.bucketName,
        "x-canister-id": this.canisterId,
        "x-project-id": this.projectId,
      },
      body: blob,
    });
    if (!res.ok) throw new Error(`Upload failed: ${res.statusText}`);
    const data = (await res.json()) as { hash: string };
    if (onProgress) onProgress(100);
    return data;
  }

  async getDirectURL(hash: string): Promise<string> {
    return `${this.gatewayUrl}/file/${hash}`;
  }
}

export type ArgoMetadata = {
  name: string
  generateName: string
  namespace: string
  selfLink: string
  uid: string
  resourceVersion: string
  generation: number
  creationTimestamp: string
}

export class ApiArgoResponse {
  constructor({
                name,
                generateName,
                namespace,
                selfLink,
                uid,
                resourceVersion,
                generation,
                creationTimestamp
              }: Partial<ArgoMetadata> = {})
  {
    this.metadata = {
      // @ts-ignore
      name,
      // @ts-ignore
      generateName,
      // @ts-ignore
      namespace,
      // @ts-ignore
      selfLink,
      // @ts-ignore
      uid,
      // @ts-ignore
      resourceVersion,
      // @ts-ignore
      generation,
      // @ts-ignore
      creationTimestamp
    };
  }

  metadata: ArgoMetadata;
}

export default ApiArgoResponse;

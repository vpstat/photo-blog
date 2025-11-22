# Deploying to Oracle Cloud

1.  **Build the Docker Image**
    ```bash
    docker build -t photo-blog .
    ```

2.  **Push to Oracle Cloud Container Registry (OCIR)**
    - Log in to your Oracle Cloud account.
    - Create a Container Registry repository.
    - Tag your image:
      ```bash
      docker tag photo-blog <region-code>.ocir.io/<tenancy-namespace>/<repo-name>:latest
      ```
    - Login to Docker:
      ```bash
      docker login <region-code>.ocir.io
      ```
    - Push the image:
      ```bash
      docker push <region-code>.ocir.io/<tenancy-namespace>/<repo-name>:latest
      ```

3.  **Deploy to Container Instances or OKE**
    - **Container Instances**: Go to "Developer Services" -> "Containers & Artifacts" -> "Container Instances". Create a new instance, select your image from OCIR, and expose port 3000.
    - **OKE (Kubernetes)**: Create a deployment manifest referencing your image and apply it to your cluster.

4.  **Access the Application**
    - Use the public IP address provided by the Container Instance or the Load Balancer in OKE.

WEB DEMO CLOUD RUN DEPLOYMENT

1. Install Google Cloud SDK: https://cloud.google.com/sdk/docs/install

2. Login and set project:
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID

3. Deploy to Cloud Run from 'web-demo' folder:
   gcloud run deploy web-demo \
     --source . \
     --region YOUR_REGION \
     --platform managed \
     --allow-unauthenticated

4. Cloud Run will provide a public HTTPS URL, e.g.:
   https://web-demo-xyz.a.run.app

5. Open this URL on your phone:
   https://web-demo-xyz.a.run.app/demo/demo.html

6. Test messages:
   - Type 'HELP' or 'START' → menu with buttons
   - Click 'FIRE', 'POLICE', 'DOCTOR'
   - Type 'STOP' → unsubscribed message
   - Type any other text → echo back

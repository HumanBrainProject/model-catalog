import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Box, Typography, Card, CardContent, Button, CircularProgress } from "@mui/material";
import { getModel } from "../datastore";

export default function ModelDetail({ auth }: { auth: any }) {
  const { id } = useParams<{ id: string }>();
  const [model, setModel] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getModel(id)
        .then((data) => setModel(data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <Box p={4} textAlign="center"><CircularProgress /></Box>;
  if (!model) return <Box p={4}><Typography>Model not found</Typography></Box>;

  return (
    <Box p={3}>
      <Card>
        <CardContent>
          <Typography variant="h4">{model.name}</Typography>
          <Typography color="textSecondary" gutterBottom>
            ID: {model.id}
          </Typography>
          <Typography variant="body1" paragraph>
            {model.description}
          </Typography>
          
          {/* Direct Navigation link to ModelResult page */}
          <Button
            component={Link}
            to={`/models/search/result?id=${model.id}`}
            variant="contained"
            color="primary"
          >
            View Validation Results
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

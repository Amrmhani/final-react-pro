
import { Box, Card, CardActionArea, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Categoryitem({ category }) {

    const navigate = useNavigate();

    return (
        <Card
            sx={{
                position: "relative",
                height: 315,
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: "none",
            }}
        >
            <CardActionArea sx={{ height: "100%" }}
                onClick={() => navigate(`/collections/${category.id}`)}
            >
                <Box
                    component="img"
                    src={category.image}
                    alt={category.name}
                    sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                    }}
                />

                <Box
                    sx={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to top, rgba(20, 15, 40, 0.8) 0%, transparent 60%)",
                    }}
                />

                <Box
                    sx={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        p: 2,
                        color: "#FFFFFF",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 18,
                            fontWeight: 700,
                        }}
                    >
                        {category.name}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 12,
                            color: "rgba(255,255,255,0.85)",
                        }}
                    >
                        View collection ›
                    </Typography>
                </Box>
            </CardActionArea>
        </Card>
    );
}

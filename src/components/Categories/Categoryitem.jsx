
import { Card, CardActionArea, CardContent, Typography } from "@mui/material";

import clothes from '../../assets/Pictures/Clothes.jpg';
import electronics from '../../assets/Pictures/Electronics.jpg';
import ceramics from '../../assets/Pictures/Ceramics.jpg';
import accessories from '../../assets/Pictures/Accessories.jpg';

const categoryImages = {
    3: accessories,
    5: electronics,
    6: clothes,
    7: ceramics,
};

export default function Categoryitem({ category }) {
    
     const image = categoryImages[category.id];

    return (
        <Card>
            <CardActionArea>
                <CardContent sx={{ textAlign: "center", py: 5 }}>
                    <Typography variant="h5">
                        {category.name}
                    </Typography>
                </CardContent>
            </CardActionArea>

        </Card>
    );
}

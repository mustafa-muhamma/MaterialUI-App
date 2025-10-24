import React from 'react'
import DrawerAppBar from './MUI Components/AppBar'
import { Avatar, Box, Button, Container, Stack, Typography } from '@mui/material'
import { grey } from '@mui/material/colors'
import BoltIcon from "@mui/icons-material/Bolt";
import SmartToyIcon from "@mui/icons-material/SmartToy";
function Home() {
    const greyColor = grey[400];
    const avatars = [
        'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    ];

    return (
        <>
            <DrawerAppBar />
            <Container maxWidth={'lg'}>
                <Stack alignItems={'center'} gap={7} sx={{ my: '50px' }}>
                    <Typography
                        variant='h1'
                        color={greyColor}
                        fontWeight={'bold'}
                        textAlign={'center'}
                    >
                        Boost your building{' '}
                        <Typography
                            component={'span'}
                            variant='h1'
                            color={'#000'}
                            fontWeight={'bold'}
                        >
                            process with{' '}
                            <Typography
                                component={'span'}
                                variant='h1'
                                fontSize={'100px'}
                                color={'success.light'}
                                fontWeight={'bold'}
                            >
                                Minimal
                            </Typography>
                        </Typography>
                    </Typography>

                    <Typography
                        variant='h5'
                        fontWeight={'light'}
                        textAlign={'center'}
                        sx={{ maxWidth: '900px' }}
                    >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis ducimus
                        quibusdam porro totam suscipit iusto voluptatum distinctio, nobis
                        molestiae sint optio a sunt sapiente necessitatibus perferendis!
                    </Typography>

                    <Box
                        sx={{
                            position: 'relative',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            mt: 4,
                            height: 100,
                        }}
                    >
                        {avatars.map((src, index) => {
                            const left = index * 50;
                            const rotate = (index - 1) * 6;
                            return (
                                <Avatar
                                    key={index}
                                    src={src}
                                    alt={`avatar-${index}`}
                                    sx={{
                                        width: 70,
                                        height: 70,
                                        position: 'absolute',
                                        left: `calc(50% - 135px + ${left}px)`,
                                        border: '4px solid #fff',
                                        boxShadow: 3,
                                        transform: `rotate(${rotate}deg)`,
                                        zIndex: 3 - index,
                                        bgcolor: 'grey.100',
                                        '&:hover': {
                                            transform: `translateY(-6px) scale(1.05) rotate(${rotate}deg)`,
                                            boxShadow: 6,
                                        },
                                    }}
                                />
                            );
                        })}

                        <Typography
                            variant="body1"
                            fontWeight={'bold'}
                            sx={{
                                color: 'text.secondary',
                                fontSize: '1rem',
                                maxWidth: 200,
                                marginLeft: '250px',
                                textAlign: { xs: 'end', sm: 'end' },
                            }}
                        >
                            160 + happy clients
                        </Typography>
                    </Box>


                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="center"
                        alignItems="center"
                        spacing={2}
                        sx={{ mt: 5 }}
                    >



                        <Button
                            variant="contained"
                            sx={{
                                px: 3,
                                py: 2,
                                borderRadius: "15px",
                                backgroundColor: "#000",
                                color: "#fff",
                                fontSize: "1rem",
                                fontWeight: 500,
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "#222",
                                },
                            }}
                            startIcon={<BoltIcon sx={{ color: "#fff" }} />}
                        >
                            Live Preview
                        </Button>

                        <Button
                            variant="outlined"
                            sx={{
                                px: 3,
                                py: 2,
                                borderRadius: "15px",
                                borderColor: "#e0e0e0",
                                backgroundColor: "#fff",
                                color: "#000",
                                fontSize: "1rem",
                                fontWeight: 500,
                                textTransform: "none",
                                "&:hover": {
                                    backgroundColor: "#f5f5f5",
                                    borderColor: "#d0d0d0",
                                },
                            }}
                            startIcon={
                                <img
                                    src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg"
                                    alt="figma"
                                    style={{ width: 20, height: 20 }}
                                />
                            }
                        >
                            Figma Preview
                        </Button>


                    </Stack>


                </Stack>
            </Container>

        </>
    )
}

export default Home

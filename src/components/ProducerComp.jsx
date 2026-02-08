import Container from '@mui/material/Container';
import { Typography, TextField, Box } from '@mui/material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import api from '../../services/api';

export default function ProducerComp({ onProductAdded }) {
    const [loading, setLoading] = useState(false);
    
    const { 
        register, 
        handleSubmit, 
        formState: { errors },
        reset
    } = useForm();

    const handleSend = async (data) => {
        setLoading(true);

        try {
            await api.post('/criar', {
                nome: data.nome,
                preco: data.preco 
            });
            reset();
            if (onProductAdded) onProductAdded(true);
            alert("Sucesso!");
        } catch (error) {
            console.log(error);
            alert("Falha!");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Container maxWidth="sm">
            <Typography variant="h3">
                Adicionar Produto
            </Typography>

            <Box
                component="form"
                sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
                noValidate
                autoComplete="off"
                onSubmit={handleSubmit(handleSend)}
            >
                <Box>
                    <TextField
                        required
                        id="nome"
                        label="Nome"
                        {...register("nome", { required: "O nome é obrigatório" })}
                        error={!!errors.nome}
                        helperText={errors.nome?.message}
                    />
                    
                    <TextField
                        required
                        id="preco"
                        label="Preço"
                        {...register("preco", { required: "O preço é obrigatório" })}
                        error={!!errors.preco}
                        helperText={errors.preco?.message}
                    />
                </Box>

                <Box>
                    <Box sx={{ '& > button': { m: 1 } }}>
                        <Button
                            size="small"
                            endIcon={<SendIcon />}
                            loading={loading}
                            loadingPosition="end"
                            variant="contained"
                            type="submit"
                        >
                            Cadastrar Produto
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Container>
    );
}
import Container from '@mui/material/Container';
import { Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

import api from '../../services/api';
import { useEffect, useState } from 'react';


const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
        backgroundColor: theme.palette.action.hover,
    },
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));


export default function ConsumerComp({ refreshTrigger, getFinished }) {
    const [produtos, setProdutos] = useState([])
    const [loading, setLoading] = useState(false);

    const getProds = async () => {
        setLoading(true)
        try {
            const { data } = await api.get("/listar")
            if (Array.isArray(data)) {
                setProdutos(data)
            }
        } catch (error) {
            setProdutos([])
            console.log(error)            
        } finally {
            setLoading(false)
            getFinished(false)
        }
    }

    useEffect(() => {
        getProds()
    }, [])

    useEffect(() => {
        if (refreshTrigger) {
            getProds()
        }
    }, [refreshTrigger])


    const handleClick = () => {
        getProds()
    }

    return (
        <Container maxWidth="sm">
            <>
                <Typography variant="h3">
                    Listagem de Produtos
                </Typography>

                <Box sx={{ '& > button': { m: 1 } }}>
                    <Button
                        size="small"
                        onClick={handleClick}
                        loading={loading}
                        variant="contained"
                    >
                        Recarregar
                    </Button>
                </Box>

                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 450 }} aria-label="customized table">
                        <TableHead>
                            <TableRow>
                                <StyledTableCell>Id</StyledTableCell>
                                <StyledTableCell align="center">Nome</StyledTableCell>
                                <StyledTableCell align="right">Preço</StyledTableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                                        <CircularProgress />
                                        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
                                            Carregando dados...
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                produtos && produtos.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                                            Nenhum produto encontrado.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    produtos && produtos.map((row) => (
                                        <StyledTableRow key={row.id}>
                                            <StyledTableCell component="th" scope="row">
                                                {row.id}
                                            </StyledTableCell>
                                            <StyledTableCell align="center">{row.nome}</StyledTableCell>
                                            <StyledTableCell align="right">{row.preco}</StyledTableCell>
                                        </StyledTableRow>
                                    ))
                                )
                            )}                         
                        </TableBody>
                    </Table>
                </TableContainer>
            </>
        </Container>
    )
}
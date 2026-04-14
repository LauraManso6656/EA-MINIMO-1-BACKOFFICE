export interface Cambio {
    camp: string;
    valorAnterior: any;
    valorNuevo: any;
    _id?: string;
}

export interface Historial {
    _id?: string;
    universidad: any;
    cambios: Cambio[];
    fechaModificacion: string;
    
}

export interface HistorialResponse {
    data: Historial[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number; //sugerido por ia
    };
}



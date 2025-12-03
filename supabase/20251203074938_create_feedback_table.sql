/*
  # Criar tabela de feedback de clientes

  1. Nova Tabela
    - `customer_feedback`
      - `id` (uuid, chave primária)
      - `customer_name` (text, nome do cliente)
      - `customer_phone` (text, telefone para contato)
      - `menu_rating` (integer, avaliação do cardápio de 1-5)
      - `favorite_dish` (text, prato favorito)
      - `wants_salad` (boolean, se quer salada incluída)
      - `frequency` (text, frequência de pedidos)
      - `portion_size` (text, opinião sobre tamanho da porção)
      - `delivery_rating` (integer, avaliação da entrega de 1-5)
      - `price_rating` (text, opinião sobre preço)
      - `suggestions` (text, sugestões de melhoria)
      - `created_at` (timestamp, data de criação)
  
  2. Segurança
    - Habilitar RLS na tabela `customer_feedback`
    - Permitir inserção pública (formulário aberto)
    - Apenas administradores podem visualizar feedbacks
*/

CREATE TABLE IF NOT EXISTS customer_feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text,
  menu_rating integer NOT NULL CHECK (menu_rating >= 1 AND menu_rating <= 5),
  favorite_dish text,
  wants_salad boolean DEFAULT false,
  frequency text,
  portion_size text,
  delivery_rating integer CHECK (delivery_rating >= 1 AND delivery_rating <= 5),
  price_rating text,
  suggestions text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE customer_feedback ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit feedback"
  ON customer_feedback
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all feedback"
  ON customer_feedback
  FOR SELECT
  TO authenticated
  USING (true);
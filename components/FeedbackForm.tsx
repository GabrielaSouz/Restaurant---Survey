"use client"
import { useState, FormEvent } from 'react';
import { Star, Send, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { FeedbackForm as FeedbackFormType } from '../types/feedback';

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FeedbackFormType>({
    customer_name: '',
    customer_phone: '',
    menu_rating: 0,
    favorite_dish: '',
    wants_salad: false,
    frequency: '',
    portion_size: '',
    delivery_rating: 0,
    price_rating: '',
    suggestions: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('customer_feedback')
        .insert([formData]);

      if (error) throw error;

      setSubmitted(true);
      setFormData({
        customer_name: '',
        customer_phone: '',
        menu_rating: 0,
        favorite_dish: '',
        wants_salad: false,
        frequency: '',
        portion_size: '',
        delivery_rating: 0,
        price_rating: '',
        suggestions: '',
      });
    } catch (error) {
      console.error('Erro ao enviar feedback:', error);
      alert('Erro ao enviar feedback. Por favor, tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({
    value,
    onChange,
    label
  }: {
    value: number;
    onChange: (rating: number) => void;
    label: string;
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="transition-transform hover:scale-110"
          >
            <Star
              size={32}
              className={
                star <= value
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'text-gray-300'
              }
            />
          </button>
        ))}
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg text-center">
        <CheckCircle2 className="mx-auto mb-4 text-green-500" size={64} />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Obrigado pelo seu feedback!
        </h2>
        <p className="text-gray-600 mb-6">
          Sua opinião é muito importante para melhorarmos nosso serviço.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Enviar Outro Feedback
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-8 bg-white rounded-2xl shadow-lg">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Fogão em Casa
        </h1>
        <p className="text-gray-600">
          Queremos saber sua opinião sobre nossas marmitas!
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Seu Nome <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.customer_name}
            onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            placeholder="Digite seu nome"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Telefone (WhatsApp)
          </label>
          <input
            type="tel"
            value={formData.customer_phone}
            onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            placeholder="(00) 00000-0000"
          />
        </div>

        <StarRating
          label="O que você está achando do nosso cardápio?"
          value={formData.menu_rating}
          onChange={(rating) => setFormData({ ...formData, menu_rating: rating })}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Qual é sua comida favorita do nosso cardápio?
          </label>
          <input
            type="text"
            value={formData.favorite_dish}
            onChange={(e) => setFormData({ ...formData, favorite_dish: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            placeholder="Ex: Frango grelhado, Bife acebolado..."
          />
        </div>

        <div className="bg-orange-50 p-4 rounded-lg">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.wants_salad}
              onChange={(e) => setFormData({ ...formData, wants_salad: e.target.checked })}
              className="mt-1 w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
            />
            <div>
              <span className="block text-sm font-medium text-gray-700">
                Você gostaria que incluíssemos salada com as marmitas?
              </span>
              <span className="text-xs text-gray-600">
                Marque se você tem interesse em ter salada como acompanhamento
              </span>
            </div>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Com que frequência você pede nossas marmitas?
          </label>
          <select
            value={formData.frequency}
            onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
          >
            <option value="">Selecione...</option>
            <option value="daily">Todos os dias</option>
            <option value="weekly">2-3 vezes por semana</option>
            <option value="occasionally">Ocasionalmente</option>
            <option value="first-time">É minha primeira vez</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            O que você acha do tamanho das porções?
          </label>
          <div className="space-y-2">
            {['Pequena demais', 'Tamanho ideal', 'Grande demais'].map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="portion_size"
                  value={option}
                  checked={formData.portion_size === option}
                  onChange={(e) => setFormData({ ...formData, portion_size: e.target.value })}
                  className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <StarRating
          label="Como você avalia nosso serviço de entrega?"
          value={formData.delivery_rating}
          onChange={(rating) => setFormData({ ...formData, delivery_rating: rating })}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            O que você acha do preço das nossas marmitas?
          </label>
          <div className="space-y-2">
            {['Muito caro', 'Preço justo', 'Bom custo-benefício', 'Muito barato'].map((option) => (
              <label key={option} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="price_rating"
                  value={option}
                  checked={formData.price_rating === option}
                  onChange={(e) => setFormData({ ...formData, price_rating: e.target.value })}
                  className="w-4 h-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sugestões de Melhorias
          </label>
          <textarea
            value={formData.suggestions}
            onChange={(e) => setFormData({ ...formData, suggestions: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none resize-none"
            placeholder="Compartilhe suas ideias para melhorarmos nosso serviço..."
          />
        </div>

        <button
          type="submit"
          disabled={loading || formData.menu_rating === 0}
          className="w-full bg-orange-500 text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            'Enviando...'
          ) : (
            <>
              <Send size={20} />
              Enviar Feedback
            </>
          )}
        </button>
      </div>
    </form>
  );
}

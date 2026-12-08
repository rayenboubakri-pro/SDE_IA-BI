// app/src/components/entreprise/services/RegionalOpportunities/index.jsx
import { useState, useEffect, useMemo } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  RefreshCw, 
  Sparkles,
  Globe,
  AlertCircle,
  Building2
} from 'lucide-react';
import { palette } from '../../../../config/theme';
import RegionalMap from './RegionalMap';
import OpportunityList from './OpportunityList';
import RegionalFilters from './RegionalFilters';
import { 
  getEntreprises, 
  getSecteurs, 
  getGouvernorats,
  getGovernoratStats 
} from '../../../../services/entreprises';
import { SECTEUR_COLORS } from '../../../../services/geographicService';

export default function RegionalOpportunities({ profileId, onBack }) {
  const [loading, setLoading] = useState(true);
  const [entreprises, setEntreprises] = useState([]);
  const [secteurs, setSecteurs] = useState([]);
  const [gouvernorats, setGouvernorats] = useState([]);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);
  
  // Filtres
  const [selectedSecteur, setSelectedSecteur] = useState('all');
  const [selectedGovernorat, setSelectedGovernorat] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEntreprise, setSelectedEntreprise] = useState(null);

  // Charger toutes les données
  const loadAllData = async () => {
    setLoading(true);
    setError(null);

    try {
      console.log('🔄 Chargement des données...');

      // Charger les entreprises
      const { data: entreprisesData, error: entError } = await getEntreprises();
      if (entError) throw new Error(entError);
      setEntreprises(entreprisesData || []);
      console.log(`✅ ${entreprisesData?.length || 0} entreprises chargées`);

      // Charger les secteurs
      const { data: secteursData, error: secError } = await getSecteurs();
      if (secError) throw new Error(secError);
      setSecteurs(secteursData || []);
      console.log(`✅ ${secteursData?.length || 0} secteurs chargés`);

      // Charger les gouvernorats
      const { data: gouvernoratsData, error: govError } = await getGouvernorats();
      if (govError) throw new Error(govError);
      setGouvernorats(gouvernoratsData || []);
      console.log(`✅ ${gouvernoratsData?.length || 0} gouvernorats chargés`);

      // Charger les statistiques
      const { data: statsData, error: statError } = await getGovernoratStats();
      if (statError) throw new Error(statError);
      setStats(statsData);
      console.log('✅ Statistiques chargées');

    } catch (err) {
      console.error('❌ Erreur chargement:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, [profileId]);

  // Filtrer les entreprises
  const filteredEntreprises = useMemo(() => {
    let filtered = [...entreprises];

    if (selectedSecteur && selectedSecteur !== 'all') {
      filtered = filtered.filter(e => e.secteur === selectedSecteur);
    }

    if (selectedGovernorat) {
      filtered = filtered.filter(e => e.gouvernorat === selectedGovernorat);
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(e => 
        e.nom?.toLowerCase().includes(searchLower) ||
        e.description?.toLowerCase().includes(searchLower) ||
        e.secteur?.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
  }, [entreprises, selectedSecteur, selectedGovernorat, searchTerm]);

  // Réinitialiser les filtres
  const resetFilters = () => {
    setSelectedSecteur('all');
    setSelectedGovernorat(null);
    setSearchTerm('');
    setSelectedEntreprise(null);
  };

  // ... suite du code (render) inchangé
  return (
    <div style={{
      minHeight: "100vh",
      background: palette.ink,
      color: palette.paper,
      padding: "1.5rem",
      fontFamily: "'IBM Plex Sans', sans-serif"
    }}>
      {/* En-tête */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '1.5rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* ... contenu identique */}
      </div>

      {/* ... suite du code inchangée */}
    </div>
  );
}
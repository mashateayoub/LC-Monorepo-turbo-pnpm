import { Button, Card } from '@monorepo/ui';

function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        gap: '40px',
      }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h1
          style={{
            fontSize: '48px',
            fontWeight: 700,
            marginBottom: '16px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Monorepo avec Turborepo
        </h1>
        <p
          style={{
            fontSize: '20px',
            color: '#a0aec0',
            marginBottom: '32px',
          }}
        >
          Une application Vite React qui consomme une bibliothèque UI partagée
        </p>
      </div>

      {/* Demo Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          maxWidth: '1200px',
          width: '100%',
        }}
      >
        <Card title="🎨 Composants UI">
          <p style={{ marginBottom: '16px' }}>
            Cette bibliothèque contient des composants React réutilisables avec
            un design moderne et des animations fluides.
          </p>
          <Button variant="primary" size="md">
            Bouton Primary
          </Button>
        </Card>

        <Card title="⚡ Turborepo">
          <p style={{ marginBottom: '16px' }}>
            Turborepo orchestre les scripts de build et dev pour optimiser les
            performances du monorepo.
          </p>
          <Button variant="secondary" size="md">
            Bouton Secondary
          </Button>
        </Card>

        <Card title="📦 pnpm Workspace">
          <p style={{ marginBottom: '16px' }}>
            Les workspaces pnpm permettent de partager des dépendances et de
            lier les packages localement.
          </p>
          <Button variant="outline" size="md">
            Bouton Outline
          </Button>
        </Card>
      </div>

      {/* Feature Showcase */}
      <Card
        title="✨ Fonctionnalités"
        style={{ maxWidth: '800px', width: '100%' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <p>✅ Hot Module Replacement (HMR) avec Vite</p>
          <p>✅ TypeScript pour la sécurité des types</p>
          <p>✅ Composants partagés entre packages</p>
          <p>✅ Build optimisé avec Turborepo</p>
          <p>✅ Design moderne avec glassmorphism</p>
        </div>
        
        <div
          style={{
            marginTop: '24px',
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="secondary" size="md">
            Medium
          </Button>
          <Button variant="outline" size="lg">
            Large
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default App;

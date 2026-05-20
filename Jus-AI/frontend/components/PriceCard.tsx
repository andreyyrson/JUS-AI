import { Card, CardContent } from '@/components/ui/card';

export default function PriceCard() {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Transparência total
          </p>
          <p className="text-2xl font-bold text-foreground mb-2">
            R$ 0,15 por página
          </p>
          <p className="text-xs text-muted-foreground">
            Sem pegadinhas, pague apenas pelo que usar
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

import { ModelCards } from "@/components/services/model-cards";
import { Container } from "@/components/ui/container";
import { bikes } from "@/data/bikes";

export const metadata = { title: "Каталог электровелосипедов" };

export default function Catalog() {
  return <Container className="space-y-7 pt-28 pb-14">
    <h1 className="h1">Каталог электровелосипедов</h1>
    <ModelCards models={bikes} />
  </Container>;
}

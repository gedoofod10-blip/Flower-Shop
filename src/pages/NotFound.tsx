import { Link } from "react-router-dom";
import { useSeo } from "../hooks/useSeo";

export default function NotFound() {
  useSeo({
    title: "الصفحة غير موجودة | Flower Shop",
    description: "الصفحة التي تبحث عنها غير متوفرة. تصفح متجر Flower Shop للورد والبوكيهات.",
    path: "/404",
  });

  return (
    <section className="container-x flex min-h-[70svh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-7xl text-gold-deep">404</p>
      <h1 className="mt-4 text-3xl font-bold text-forest-deep sm:text-4xl">عذرًا، الصفحة غير موجودة</h1>
      <p className="mt-4 max-w-md text-base leading-8 text-muted">
        ربما تغيّر الرابط، لكن متجرنا ما زال مليئًا بالورد الجميل.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">
          العودة للرئيسية
        </Link>
        <Link to="/shop" className="btn-outline">
          تصفح المتجر
        </Link>
      </div>
    </section>
  );
}

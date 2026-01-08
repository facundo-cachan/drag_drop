interface BannerSlide {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  features?: string[];
  pricing?: {
    price: string;
    label?: string;
  };
  cta?: {
    text: string;
    action?: () => void;
  };
  backgroundColor?: string;
  textColor?: string;
}

interface BannerProps {
  id?: string;
  slides?: BannerSlide[];
  autoPlay?: boolean;
  interval?: number;
  showIndicators?: boolean;
  showControls?: boolean;
  className?: string;
}

export default BannerProps;

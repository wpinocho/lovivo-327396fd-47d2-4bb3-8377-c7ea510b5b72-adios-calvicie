export const BrandLogoLeft = () => {
  return (
    <a href="/" aria-label="FolliGen Home" className="flex items-center group">
      <img 
        src="/logo.png"
        alt="FolliGen Logo"
        className="h-10 w-auto object-contain transition-transform group-hover:scale-105" 
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          const parent = e.currentTarget.parentElement;
          if (parent) {
            parent.innerHTML = '<span class="text-2xl font-bold bg-gradient-gold bg-clip-text text-transparent">FolliGen</span>';
          }
        }}
      />
    </a>
  )
}
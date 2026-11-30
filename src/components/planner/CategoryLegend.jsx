import { useLanguage } from '../../contexts/LanguageContext'
import { CATEGORIES } from '../../utils/sampleData'
import { classNames } from '../../utils/dateHelpers'

export function CategoryLegend() {
  const { t, isRTL } = useLanguage()
  return (
    <div className={classNames('bg-darkgray/50 rounded-xl border border-border p-4', isRTL && 'rtl')}>
      <p className="text-body-sm font-medium text-softgray mb-3">{t('planner.category')}</p>
      <div className={classNames('flex flex-wrap gap-2', isRTL && 'rtl')}>
        {CATEGORIES.map(cat => (
          <span
            key={cat.id}
            className={classNames(
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-body-sm font-medium',
              'bg-white/5 border border-border',
              'hover:bg-white/10 transition-colors'
            )}
            style={{ borderColor: `${cat.color}40`, color: cat.color }}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
            {t(`categories.${cat.id}`)}
          </span>
        ))}
      </div>
    </div>
  )
}
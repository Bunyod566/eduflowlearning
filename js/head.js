// EduFlow: <head> ichida yuklanadi (Tailwind sozlamasi, qorong'i rejim)
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                }
            }
        }
    }
}
// Qorong'i rejimni sahifa chizilishidan oldin yoqish (sahifalar almashganda yaltirash bo'lmasligi uchun)
try { if (localStorage.getItem('eduflow_theme') === 'dark') document.documentElement.classList.add('dark'); } catch (e) { }

// EduFlow: ishga tushirish. Boshqa barcha js fayllardan keyin ulanadi.

initCloud();
startTeacherCourses();
initComments();
// Avval ro'yxatdan o'tgan (reyestrda yo'q) foydalanuvchini ham qo'shib qo'yish
registerUserInRegistry(currentUser);
checkAccountStatus();

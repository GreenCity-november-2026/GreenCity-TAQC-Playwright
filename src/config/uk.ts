export const uk = {
  news: {
    heading: "Еко новини",
    filters: {
      ads: "Реклама",
    },
    search: {
      placeholder: "Пошук",
    },
    itemsFound: (count: number) => {
      const lastTwo = count % 100;
      const lastOne = count % 10;

      const form =
        lastTwo >= 11 && lastTwo <= 14
          ? "новин"
          : lastOne === 1
            ? "новина"
            : lastOne >= 2 && lastOne <= 4
              ? "новини"
              : "новин";

      return `${count} ${form} знайдено`;
    },

    emptyState: {
      title: "На жаль, новин не знайдено",
      description:
        "Ніяких новин знайти не вдалося. Будь ласка, поміняйте фільтри, щоб отримати результат.",
    },

    backToNews: "Повернутися",
  },

  auth: {
    signIn: "Увійти",
    welcomeBack: "З поверненням!",
    badCredentials: "Неправильна електронна пошта або пароль",
  },

  home: {
    startFormingHabit: "Почніть формувати звичку!",
  },
};

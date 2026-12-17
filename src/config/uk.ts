export const uk = {
  news: {
    heading: "Еко новини",
    filters: {
      ads: "Реклама",
    },
    search: {
      placeholder: "Search",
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
      title: "На жаль, більше новин не знайдено",
      description:
        "Ми не знайшли більше новин. Будь ласка, змініть фільтри, щоб отримати інший результат.",
    },

    backToNews: "Повернутися до новин",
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

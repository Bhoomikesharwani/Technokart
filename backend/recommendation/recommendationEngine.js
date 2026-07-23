export const getRecommendations = (user, products) => {
  const scoredProducts = products.map((product) => {
    let score = 0;

    const tags = product.tags || [];

    if (user.branch && tags.includes(user.branch.toLowerCase())) score += 5;
    if (user.year && tags.includes(`${user.year}-year`)) score += 4;
    if (user.examUpcoming && tags.includes("exam")) score += 6;
    if (user.semester && tags.includes(`sem-${user.semester}`)) score += 3;

    return { ...product._doc, score };
  });

  return scoredProducts.sort((a, b) => b.score - a.score).slice(0, 6);
};
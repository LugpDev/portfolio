type ActiveLink =
  | 'home'
  | 'education'
  | 'certifications'
  | 'projects'
  | 'skillset';

// Section tops, listed in page order
type Positions = {
  education: number;
  certifications: number;
  projects: number;
  skillset: number;
};

export const checkActiveLink = (positions: Positions): ActiveLink => {
  const { scrollTop, scrollHeight } = document.documentElement;
  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;

  if (scrollTop < 200) {
    return 'home';
  }

  // The last section may be too short to ever reach the top of the viewport
  if (scrollTop + viewportHeight >= scrollHeight - 2) {
    return 'skillset';
  }

  let active: ActiveLink = 'home';
  for (const [id, top] of Object.entries(positions)) {
    if (scrollTop >= top - 100) active = id as ActiveLink;
  }

  return active;
};

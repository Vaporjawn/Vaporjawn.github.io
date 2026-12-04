import React, { useState, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Chip,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  InputAdornment,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Stack,
  useTheme,
  alpha,
  type SelectChangeEvent,
} from "@mui/material";
import { Search as SearchIcon, CalendarToday, AccessTime, Article as ArticleIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import SEO from "../../components/SEO/SEO";
import { BlogFilter } from "../../types/blog";
import { filterBlogPosts, getAllTags, formatDate } from "../../utils/blogUtils";
import { getAllBlogPosts } from "../../utils/blogLoader";

// Real posts loaded from content/blog/*.md(x) at build time — see utils/blogLoader.ts.
const ALL_POSTS = getAllBlogPosts();

/**
 * Blog index page with search, tag filter and sort controls.
 */
const BlogListPage: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const [filter, setFilter] = useState<BlogFilter>({
    searchQuery: "",
    sortBy: "date",
    sortOrder: "desc",
  });

  // Get all unique tags from posts
  const allTags = useMemo(() => getAllTags(ALL_POSTS), []);

  // Apply filters
  const filteredPosts = useMemo(() =>
    filterBlogPosts(ALL_POSTS, filter),
    [filter]
  );

  /**
   * Updates the search text filter.
   *
   * @param event - The input change event
   */
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(prev => ({ ...prev, searchQuery: event.target.value }));
  };

  /**
   * Toggles a tag in the active filter.
   *
   * @param tag - The tag that was clicked
   */
  const handleTagClick = (tag: string) => {
    setFilter(prev => ({
      ...prev,
      tag: prev.tag === tag ? undefined : tag,
    }));
  };

  /**
   * Changes the sort order.
   *
   * @param event - The select change event
   */
  const handleSortChange = (event: SelectChangeEvent) => {
    setFilter(prev => ({
      ...prev,
      sortBy: event.target.value as BlogFilter["sortBy"],
    }));
  };

  /**
   * Opens a blog post.
   *
   * @param slug - Slug of the post
   */
  const handlePostClick = (slug: string) => {
    navigate(`/blog/${slug}`);
  };

  return (
    <>
      <SEO
        title="Blog - Victor Williams"
        description="Technical articles about web development, React, TypeScript, performance optimization, and software engineering best practices."
        type="website"
        keywords="blog, web development, React, TypeScript, performance, tutorials"
      />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          pt: 0,
          pb: 4,
          background:
            theme.palette.mode === "dark"
              ? `linear-gradient(180deg, ${alpha(theme.palette.primary.main, 0.05)} 0%, ${theme.palette.background.default} 100%)`
              : theme.palette.background.default,
        }}
      >
        <Container maxWidth="lg">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Box
              sx={{
                textAlign: "center",
                mb: 3
              }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 800,
                  mb: 0.5,
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Technical Blog
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "text.secondary",
                  maxWidth: 600,
                  mx: "auto"
                }}>
                Insights on web development, performance optimization, and software engineering best practices
              </Typography>
            </Box>
          </motion.div>

          {/* Search and Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Box sx={{
              mb: 3
            }}>
              <Grid container spacing={2} sx={{
                mb: 1.5
              }}>
                <Grid size={{ xs: 12, md: 8 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search articles..."
                    value={filter.searchQuery}
                    onChange={handleSearchChange}
                    slotProps={{ input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                    } }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                      },
                    }}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Sort By</InputLabel>
                    <Select
                      value={filter.sortBy}
                      label="Sort By"
                      onChange={handleSortChange}
                      sx={{ borderRadius: 2 }}
                    >
                      <MenuItem value="date">Most Recent</MenuItem>
                      <MenuItem value="title">Title (A-Z)</MenuItem>
                      <MenuItem value="readTime">Read Time</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              {/* Tag Filter */}
              {allTags.length > 0 && (
                <Box>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: "text.secondary",
                      mb: 0.5
                    }}>
                    Filter by topic:
                  </Typography>
                  <Stack direction="row" spacing={0.75} useFlexGap sx={{
                    flexWrap: "wrap"
                  }}>
                    {allTags.map(tag => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        onClick={() => handleTagClick(tag)}
                        color={filter.tag === tag ? "primary" : "default"}
                        variant={filter.tag === tag ? "filled" : "outlined"}
                        sx={{
                          transition: "all 0.2s",
                          "&:hover": {
                            transform: "translateY(-2px)",
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          </motion.div>

          {/* Blog Posts Grid */}
          {filteredPosts.length === 0 ? (
            <Box
              sx={{
                textAlign: "center",
                py: 8
              }}>
              <Typography variant="h5" gutterBottom sx={{
                color: "text.secondary"
              }}>
                No articles found
              </Typography>
              <Typography variant="body1" sx={{
                color: "text.secondary"
              }}>
                Try adjusting your search or filters
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={2.5}>
              {filteredPosts.map((post, index) => (
                <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={post.slug}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                      ease: [0.25, 0.1, 0.25, 1],
                    }}
                    style={{ height: "100%" }}
                  >
                    <Card
                      elevation={0}
                      sx={{
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        borderRadius: 4,
                        background: alpha(theme.palette.background.paper, 0.85),
                        backdropFilter: "blur(10px)",
                        border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                        overflow: "hidden",
                        "@media (prefers-reduced-motion: reduce)": {
                          transition: "none",
                        },
                        "&:hover": {
                          transform: "translateY(-4px)",
                          borderColor: alpha(theme.palette.primary.main, 0.4),
                          boxShadow: `0 20px 40px ${alpha(theme.palette.primary.main, 0.25)},
                                     0 0 0 1px ${alpha(theme.palette.primary.main, 0.1)}`,
                        },
                      }}
                    >
                      <CardActionArea
                        onClick={() => handlePostClick(post.slug)}
                        sx={{
                          height: "100%",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "stretch",
                        }}
                      >
                        {/* Thumbnail Area - Always rendered for consistent card heights */}
                        <Box
                          sx={{
                            position: "relative",
                            height: 130,
                            overflow: "hidden",
                            background: post.image
                              ? "transparent"
                              : `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.15)} 0%, ${alpha(theme.palette.secondary.main, 0.15)} 100%)`,
                            backdropFilter: post.image ? "none" : "blur(10px)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            "&::after": {
                              content: "\"\"",
                              position: "absolute",
                              top: 0,
                              left: 0,
                              right: 0,
                              bottom: 0,
                              background: post.image
                                ? `linear-gradient(
                                    to bottom,
                                    ${alpha(theme.palette.background.default, 0.3)} 0%,
                                    ${alpha(theme.palette.primary.main, 0.1)} 100%
                                  )`
                                : "none",
                              transition: "opacity 0.3s ease",
                              pointerEvents: "none",
                            },
                            "&:hover::after": {
                              opacity: post.image ? 0.6 : 1,
                            },
                          }}
                        >
                          {post.image ? (
                            <CardMedia
                              component="img"
                              height="130"
                              image={post.image}
                              alt={post.title}
                              sx={{
                                objectFit: "cover",
                                transition: "transform 0.4s ease",
                                width: "100%",
                                "&:hover": {
                                  transform: "scale(1.05)",
                                },
                              }}
                            />
                          ) : (
                            <ArticleIcon
                              sx={{
                                fontSize: 48,
                                color: alpha(theme.palette.primary.main, 0.4),
                                transition: "all 0.4s ease",
                                zIndex: 1,
                                "&:hover": {
                                  color: alpha(theme.palette.primary.main, 0.6),
                                  transform: "scale(1.1)",
                                },
                              }}
                            />
                          )}
                        </Box>
                        <CardContent sx={{ flexGrow: 1, p: 2 }}>
                          <Box sx={{
                            mb: 1
                          }}>
                            <Stack
                              direction="row"
                              spacing={0.75}
                              useFlexGap
                              sx={{
                                mb: 0,
                                flexWrap: "wrap"
                              }}>
                              {post.tags.slice(0, 2).map((tag, tagIndex) => (
                                <Chip
                                  key={tag}
                                  label={tag}
                                  size="small"
                                  sx={tagIndex === 0 ? {
                                    background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                    color: "#fff",
                                    fontWeight: 700,
                                    fontSize: "0.8125rem",
                                    letterSpacing: "0.02em",
                                    transition: "all 0.3s ease",
                                    "&:hover": {
                                      transform: "translateY(-2px)",
                                      boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.4)}`,
                                    },
                                  } : {
                                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                                    color: "vaporwave.accentText", // palette path: resolves through the theme, degrades quietly without it
                                    fontWeight: 600,
                                    fontSize: "0.75rem",
                                    border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                      bgcolor: alpha(theme.palette.primary.main, 0.15),
                                      borderColor: alpha(theme.palette.primary.main, 0.4),
                                    },
                                  }}
                                />
                              ))}
                              {post.tags.length > 2 && (
                                <Chip
                                  label={`+${post.tags.length - 2}`}
                                  size="small"
                                  sx={{
                                    bgcolor: alpha(theme.palette.text.secondary, 0.08),
                                    color: theme.palette.text.secondary,
                                    fontSize: "0.75rem",
                                  }}
                                />
                              )}
                            </Stack>
                          </Box>

                          <Typography
                            variant="h5"
                            component="h2"
                            gutterBottom
                            sx={{
                              fontWeight: 700,
                              mb: 1,
                              fontSize: "1.1rem",
                              lineHeight: 1.3,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                              transition: "all 0.3s ease",
                              "&:hover": {
                                background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                                backgroundClip: "text",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                              },
                            }}
                          >
                            {post.title}
                          </Typography>

                          <Typography
                            variant="body2"
                            sx={{
                              color: "text.secondary",
                              mb: 1.5,
                              lineHeight: 1.5,
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden"
                            }}>
                            {post.excerpt || post.description}
                          </Typography>

                          <Stack
                            direction="row"
                            spacing={2}
                            sx={{
                              alignItems: "center",
                              mt: "auto",
                              pt: 1,
                              borderTop: `1px solid ${alpha(theme.palette.divider, 0.5)}`
                            }}>
                            <Stack direction="row" spacing={0.75} sx={{
                              alignItems: "center"
                            }}>
                              <CalendarToday
                                sx={{
                                  fontSize: 18,
                                  color: theme.palette.primary.main,
                                  opacity: 0.8,
                                }}
                              />
                              <Typography
                                variant="caption"
                                sx={{
                                  color: theme.palette.text.secondary,
                                  fontWeight: 500,
                                  fontSize: "0.8125rem",
                                }}
                              >
                                {formatDate(post.date)}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={0.75} sx={{
                              alignItems: "center"
                            }}>
                              <AccessTime
                                sx={{
                                  fontSize: 18,
                                  color: theme.palette.secondary.main,
                                  opacity: 0.8,
                                }}
                              />
                              <Typography
                                variant="caption"
                                sx={{
                                  color: theme.palette.text.secondary,
                                  fontWeight: 500,
                                  fontSize: "0.8125rem",
                                }}
                              >
                                {post.readTime} min read
                              </Typography>
                            </Stack>
                          </Stack>
                        </CardContent>
                      </CardActionArea>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>
    </>
  );
};

export default BlogListPage;

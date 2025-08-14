import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Card, Typography, Tag, Space, Avatar, Button } from 'antd';
import { 
  ArrowLeftOutlined, 
  EyeOutlined, 
  MessageOutlined, 
  HeartOutlined,
  HeartFilled 
} from '@ant-design/icons';
import { 
  fetchPostBySlug,
  clearCurrentPost,
  selectCurrentPost,
  selectPostsLoading,
  selectPostsErrors,
  togglePostLike
} from '../store/postsSlice';
import Comments from '../components/Comments';
import '../styles/ViewPost.css';
import toast from 'react-hot-toast';

const { Title, Text } = Typography;

const PublicPostView = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const post = useSelector(selectCurrentPost);
  const loading = useSelector(selectPostsLoading);
  const errors = useSelector(selectPostsErrors);
  const { isAuthenticated } = useSelector(state => state.auth);

  useEffect(() => {
    if (slug) {
      dispatch(fetchPostBySlug(slug));
    }
    
    return () => {
      dispatch(clearCurrentPost());
    };
  }, [slug, dispatch]);

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error('Please log in to like this post');
      return;
    }

    console.log('Post object keys:', Object.keys(post));
    console.log('Current like state before (user_liked):', post.user_liked);
    console.log('Current like state before (userLiked):', post.userLiked);
    console.log('Current like count before:', post.like_count);

    try {
      const result = await dispatch(togglePostLike({ postId: post.post_id, likeType: 'like' })).unwrap();
      console.log('Like result:', result);
      
      // Show success message based on like/unlike action
      if (result.liked || result.userLiked) {
        toast.success('❤️ You liked this post!');
      } else {
        toast('💔 You unliked this post', {
          icon: '💔',
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          }
        });
      }
    } catch (error) {
      console.error('Like error:', error);
      toast.error('Failed to like post. Please try again.');
    }
  };

  if (loading.currentPost) {
    return (
      <div className="view-post-container">
        <Card loading={true} />
      </div>
    );
  }

  if (errors.currentPost) {
    return (
      <div className="view-post-container">
        <Card>
          <Text>Error: {errors.currentPost}</Text>
        </Card>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="view-post-container">
        <Card>
          <Text>Post not found</Text>
        </Card>
      </div>
    );
  }

  return (
    <div className="view-post-container">
      <div className="view-post-header">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/')}
        >
          Back to Home
        </Button>
      </div>

      <Card className="view-post-card">
        <div className="view-post-meta">
          <div style={{ flex: 1 }}>
            <Title level={1} className="view-post-title">
              {post.title}
            </Title>
            <Space size="medium" className="view-post-stats" wrap>
              <Text type="secondary" className="view-post-stats">
                <EyeOutlined /> {post.views || 0} views
              </Text>
              <Text type="secondary" className="view-post-stats">
                <MessageOutlined /> {post.comment_count || 0} comments
              </Text>
              <Button
                type="text"
                icon={(post.user_liked || post.userLiked) ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
                onClick={handleLike}
                loading={loading.likeLoading}
                style={{
                  color: (post.user_liked || post.userLiked) ? '#ff4d4f' : '#6b6b6b',
                  padding: '4px 8px',
                  height: 'auto',
                  fontSize: '14px',
                  transition: 'all 0.2s ease',
                  borderRadius: '6px',
                  backgroundColor: (post.user_liked || post.userLiked) ? 'rgba(255, 77, 79, 0.1)' : 'transparent'
                }}
                onMouseEnter={(e) => {
                  if (!(post.user_liked || post.userLiked)) {
                    e.currentTarget.style.color = '#ff4d4f';
                    e.currentTarget.style.backgroundColor = 'rgba(255, 77, 79, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!(post.user_liked || post.userLiked)) {
                    e.currentTarget.style.color = '#6b6b6b';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                {post.like_count || 0} {(post.like_count || 0) === 1 ? 'like' : 'likes'}
              </Button>
            </Space>
          </div>
        </div>

        {post.featured_image && (
          <img 
            src={post.featured_image} 
            alt={post.title}
            className="view-post-featured-image"
          />
        )}

        <div className="view-post-author">
          <Avatar src={post.profile_picture} size="large">
            {post.username?.[0]?.toUpperCase()}
          </Avatar>
          <div>
            <div className="view-post-author-name">{post.username}</div>
            <div className="view-post-date">
              Published on {new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>

        {post.excerpt && (
          <div className="view-post-excerpt">
            {post.excerpt}
          </div>
        )}

        <div 
          className="view-post-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags && post.tags.length > 0 && (
          <div className="view-post-tags">
            <div className="view-post-tags-title">Tags</div>
            <Space wrap>
              {post.tags.map((tag, index) => (
                <Tag key={index} className="view-post-tag">{tag}</Tag>
              ))}
            </Space>
          </div>
        )}

        <div className="view-post-footer">
          Published: {new Date(post.created_at).toLocaleString()}
          {post.updated_at !== post.created_at && (
            <> • Last Updated: {new Date(post.updated_at).toLocaleString()}</>
          )}
        </div>
      </Card>

      {/* Comments Section */}
      <Comments postId={post.post_id} />
    </div>
  );
};

export default PublicPostView;

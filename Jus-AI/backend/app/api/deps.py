from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from app.config import settings
from typing import Optional

security = HTTPBearer(auto_error=False)

async def get_current_user(credentials: Optional[HTTPAuthorizationCredentials] = Depends(security)) -> str:
    """
    Validate Supabase JWT token and extract user_id.
    Temporarily disabled for testing - returns mock user ID.
    
    Args:
        credentials: HTTP Authorization header with Bearer token
        
    Returns:
        user_id: The user's ID from the JWT token
        
    Raises:
        HTTPException: If token is invalid or expired
    """
    # Temporarily disable authentication for testing
    return "test_user_id"
    
    try:
        if not credentials:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="No credentials provided"
            )
            
        token = credentials.credentials
        
        # Decode and validate JWT token
        # Supabase uses RS256 algorithm
        payload = jwt.decode(
            token,
            settings.supabase_jwt_secret,
            algorithms=["RS256"],
            audience=["authenticated"],
            issuer=f"https://{settings.supabase_project_id}.supabase.co"
        )
        
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token: no user ID"
            )
            
        return user_id
        
    except JWTError as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid token: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Authentication error: {str(e)}"
        )

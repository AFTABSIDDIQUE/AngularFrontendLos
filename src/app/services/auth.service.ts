
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import jwtDecode from 'jwt-decode';

interface JwtPayload {
  sub: string; // match your backend claim name (sometimes it's "sub" or "id")
  exp: number;
  iat: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'https://localhost:5227';

  constructor(private http: HttpClient) {}


  login(credentials: { userName: string; passwordHash: string }): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(      
      `${this.baseUrl}/auth`,
      credentials
    );
  }

  getUserIdFromToken(): string | null {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.sub;
    } catch (e) {
      console.error('Invalid token', e);
      return null;
    }
  }

  getUserById(userId: string): Observable<any> {
    console.log("userid");
    return this.http.get<{ userName: string; profilePicUrl: string }>(
      `${this.baseUrl}/FetchUser/${userId}`
    );
  }
}

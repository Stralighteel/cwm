#!/usr/bin/env python3
"""CWM 웹사이트 스크래핑 스크립트"""

import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin
import time
import re

BASE_URL = "http://cwmcenter.net/"

# 스크래핑할 페이지 목록 (실제 URL 확인 후 수정)
PAGES = {
    "홈": "/",
    "CWM 사역": "/cmw-%ec%82%ac%ec%97%ad/",  # URL 인코딩
    "CWM 연혁": "/cwm-연혁/",
    "CWM 전도훈련": "/cwm-전도훈련/",
    "전도훈련세미나": "/전도훈련세미나/",
    "CWM 섬기는 사람들": "/cwm-섬기는-사람들/",
    "CWM 미국": "/cwm-미국/",
    "CWM 태국": "/cwm-태국-지부/",
    "CWM 한국": "/cwm-한국-지부/",
    "CWM 잠비야": "/cwm-잠비야-지부/",
    "전도훈련 교재 소개": "/cwm-전도훈련-교재-소개-2/",
    "4분전도 매뉴얼": "/4분전도-매뉴얼/",
    "신청서": "/신청서/",
    "세미나 안내": "/전도훈련세미나-안내-2/",
    "세미나 등록": "/전도훈련세미나등록/",
    "전도지 제작 현황": "/전도지-제작-현황/",
    "Youtube 방송": "/youtube/",
    "CWM 소식": "/cwm-소식/",
    "포토갤러리": "/photo/",  # 실제 URL
    "자료실": "/board/",  # 실제 URL
}

def clean_text(text):
    """텍스트 정리"""
    if not text:
        return ""
    # 여러 공백을 하나로
    text = re.sub(r'\s+', ' ', text)
    # 앞뒤 공백 제거
    text = text.strip()
    return text

def scrape_page(url, page_name):
    """단일 페이지 스크래핑"""
    try:
        full_url = urljoin(BASE_URL, url)
        headers = {
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        }
        response = requests.get(full_url, headers=headers, timeout=10)
        response.encoding = 'utf-8'
        
        if response.status_code != 200:
            return {"page": page_name, "url": full_url, "status": "error", "content": f"HTTP {response.status_code}"}
        
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # 불필요한 요소 제거
        for element in soup.find_all(['script', 'style', 'nav', 'footer', 'header']):
            element.decompose()
        
        # 메인 콘텐츠 영역 찾기
        main_content = soup.find('main') or soup.find('article') or soup.find(class_=re.compile(r'content|main|entry'))
        
        if not main_content:
            main_content = soup.find('body')
        
        # 제목 추출
        title = soup.find('h1')
        title_text = clean_text(title.get_text()) if title else page_name
        
        # 텍스트 콘텐츠 추출
        paragraphs = []
        if main_content:
            for p in main_content.find_all(['p', 'h1', 'h2', 'h3', 'h4', 'li']):
                text = clean_text(p.get_text())
                if text and len(text) > 5:
                    tag_name = p.name.upper()
                    if tag_name.startswith('H'):
                        paragraphs.append(f"\n### {text}\n")
                    elif tag_name == 'LI':
                        paragraphs.append(f"- {text}")
                    else:
                        paragraphs.append(text)
        
        # 이미지 추출
        images = []
        if main_content:
            for img in main_content.find_all('img'):
                src = img.get('src', '')
                alt = img.get('alt', '')
                if src and not 'icon' in src.lower():
                    images.append({"src": src, "alt": alt})
        
        # 링크 추출
        links = []
        if main_content:
            for a in main_content.find_all('a'):
                href = a.get('href', '')
                text = clean_text(a.get_text())
                if href and text and not href.startswith('#'):
                    links.append({"href": href, "text": text})
        
        # 동영상 추출
        videos = []
        if main_content:
            for video in main_content.find_all('video'):
                src = video.get('src') or (video.find('source').get('src') if video.find('source') else '')
                if src:
                    videos.append(src)
            # iframe (YouTube 등)
            for iframe in main_content.find_all('iframe'):
                src = iframe.get('src', '')
                if 'youtube' in src or 'vimeo' in src:
                    videos.append(src)
        
        return {
            "page": page_name,
            "url": full_url,
            "status": "success",
            "title": title_text,
            "content": "\n".join(paragraphs),
            "images": images,
            "links": links,
            "videos": videos
        }
        
    except Exception as e:
        return {"page": page_name, "url": url, "status": "error", "content": str(e)}

def main():
    """메인 실행"""
    results = []
    
    print("CWM 웹사이트 스크래핑 시작...\n")
    
    for page_name, url in PAGES.items():
        print(f"스크래핑 중: {page_name} ({url})")
        result = scrape_page(url, page_name)
        results.append(result)
        time.sleep(0.5)  # 서버 부하 방지
    
    # 마크다운 문서 생성
    output = []
    output.append("# CWM 웹사이트 콘텐츠 스크래핑 결과\n")
    output.append(f"> 스크래핑 대상: http://cwmcenter.net/\n")
    output.append(f"> 총 페이지: {len(results)}개\n")
    output.append("---\n")
    
    for result in results:
        output.append(f"\n## 📄 {result['page']}\n")
        output.append(f"**URL**: {result['url']}\n")
        output.append(f"**상태**: {result['status']}\n")
        
        if result['status'] == 'success':
            if result.get('title'):
                output.append(f"**제목**: {result['title']}\n")
            
            output.append("\n### 콘텐츠\n")
            if result.get('content'):
                output.append(result['content'])
            else:
                output.append("(콘텐츠 없음)")
            
            if result.get('images'):
                output.append(f"\n\n### 이미지 ({len(result['images'])}개)\n")
                for img in result['images'][:10]:  # 최대 10개
                    output.append(f"- {img['alt'] or '(설명없음)'}: {img['src']}\n")
            
            if result.get('videos'):
                output.append(f"\n### 동영상 ({len(result['videos'])}개)\n")
                for video in result['videos']:
                    output.append(f"- {video}\n")
            
            if result.get('links'):
                output.append(f"\n### 주요 링크 ({len(result['links'])}개)\n")
                for link in result['links'][:10]:  # 최대 10개
                    output.append(f"- [{link['text']}]({link['href']})\n")
        else:
            output.append(f"\n**오류**: {result.get('content', 'Unknown error')}\n")
        
        output.append("\n---\n")
    
    # 파일 저장
    with open("02_scraped_content.md", "w", encoding="utf-8") as f:
        f.write("\n".join(output))
    
    print(f"\n완료! 결과가 02_scraped_content.md에 저장되었습니다.")
    print(f"성공: {sum(1 for r in results if r['status'] == 'success')}개")
    print(f"실패: {sum(1 for r in results if r['status'] == 'error')}개")

if __name__ == "__main__":
    main()

